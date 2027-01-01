(function () {
  'use strict';

  function injectGovBadgeStyles() {
    const old = document.getElementById('vl-gov-badge-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-badge-styles';
    style.textContent = `
      .vl-gov-tablet .vl-gov-sidebar {
        gap: 6px !important;
      }
      .vl-gov-tablet .vl-gov-side-card {
        padding: 8px 10px !important;
        gap: 3px !important;
      }
      .vl-gov-tablet .vl-gov-side-card .vl-gov-btn {
        padding: 6px 8px !important;
        font-size: 10.5px !important;
        margin-top: 2px !important;
      }

      .vl-gov-overlay .vl-gov-subcard {
        width: min(820px, 94vw);
        max-height: 86vh;
      }

      .vl-minimap-ep-hud {
        position: fixed;
        left: 18px;
        bottom: 248px;
        z-index: 26;
        display: none;
        align-items: center;
        gap: 9px;
        background: rgba(11, 15, 26, 0.88);
        border: 1px solid rgba(250, 204, 21, 0.4);
        border-radius: 8px;
        padding: 6px 10px;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        pointer-events: none;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-minimap-ep-hud.visible { display: flex; }
      .vl-minimap-ep-pair { display: flex; align-items: center; gap: 4px; }
      .vl-minimap-ep-title {
        font-size: 10px;
        font-weight: 800;
        color: #f8fafc;
        line-height: 1.2;
        max-width: 150px;
      }

      .vl-uni-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
        gap: 10px;
        max-height: 410px;
        overflow-y: auto;
        padding-right: 4px;
      }
      .vl-uni-card {
        background: rgba(24, 21, 52, 0.9);
        border: 1.5px solid rgba(255, 255, 255, 0.14);
        border-radius: 8px;
        padding: 10px 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        transition: border-color 0.14s ease, background 0.14s ease, transform 0.1s ease;
      }
      .vl-uni-card:hover {
        border-color: #60a5fa;
        background: rgba(38, 34, 78, 0.95);
        transform: translateY(-2px);
      }
      .vl-uni-card.active {
        border-color: #22c55e;
        background: rgba(22, 68, 48, 0.65);
      }
      .vl-uni-swatch {
        width: 58px;
        height: 78px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45);
      }
      .vl-uni-label {
        font-size: 10.5px;
        font-weight: 800;
        color: #f1f5f9;
        text-align: center;
        line-height: 1.25;
      }

      .vl-ep-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 9px;
        max-height: 390px;
        overflow-y: auto;
        padding-right: 4px;
      }
      .vl-ep-card {
        background: rgba(24, 21, 52, 0.9);
        border: 1.5px solid rgba(255, 255, 255, 0.14);
        border-radius: 8px;
        padding: 10px 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        text-align: left;
        transition: border-color 0.14s ease, background 0.14s ease;
      }
      .vl-ep-card:hover {
        border-color: #facc15;
        background: rgba(42, 37, 84, 0.95);
      }
      .vl-ep-card.active {
        border-color: #22c55e;
        background: rgba(22, 68, 48, 0.65);
      }

      .vl-ep-inspect-overlay {
        position: absolute;
        inset: 0;
        background: rgba(5, 8, 16, 0.84);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 64;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-ep-inspect-overlay.open { display: flex; }

      .vl-ep-inspect-card {
        width: min(560px, 92vw);
        background: linear-gradient(180deg, #161822 0%, #0e1017 100%);
        border: 1.5px solid rgba(250, 204, 21, 0.45);
        border-radius: 12px;
        padding: 24px 28px;
        box-shadow: 0 28px 75px rgba(0, 0, 0, 0.95);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        text-align: center;
      }

      .vl-gov-id-overlay {
        position: absolute;
        inset: 0;
        background: rgba(5, 8, 16, 0.78);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 62;
        pointer-events: auto;
        perspective: 1300px;
        font-family: 'Roboto', 'Times New Roman', serif;
      }
      .vl-gov-id-overlay.open { display: flex; }

      .vl-gov-id-book {
        position: relative;
        width: min(690px, 95vw);
        height: 306px;
        background: linear-gradient(145deg, #5e1118 0%, #3d090e 55%, #2b060a 100%);
        border: 2px solid #7f1d1d;
        border-radius: 10px;
        padding: 9px;
        box-shadow: 0 30px 75px rgba(0, 0, 0, 0.94), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
        transform-origin: center center;
        transform: rotateY(-86deg) scale(0.86);
        opacity: 0;
        transition: transform 0.44s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
      }
      .vl-gov-id-overlay.open .vl-gov-id-book.revealed {
        transform: rotateY(0deg) scale(1);
        opacity: 1;
      }
      .vl-gov-id-overlay.open .vl-gov-id-book.closing {
        transform: rotateY(86deg) scale(0.86);
        opacity: 0;
      }
      .vl-gov-id-spine {
        position: absolute;
        top: 6px;
        bottom: 6px;
        left: 50%;
        width: 10px;
        transform: translateX(-50%);
        background: linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(255,255,255,0.08) 50%, rgba(0,0,0,0.45) 100%);
        z-index: 5;
        pointer-events: none;
      }
      .vl-gov-id-page {
        position: relative;
        background-color: #f7f6f2;
        background-image:
          repeating-linear-gradient(0deg, rgba(30, 58, 138, 0.045) 0px, rgba(30, 58, 138, 0.045) 1px, transparent 1px, transparent 5px),
          repeating-linear-gradient(90deg, rgba(185, 28, 28, 0.035) 0px, rgba(185, 28, 28, 0.035) 1px, transparent 1px, transparent 5px);
        border: 1px solid #cbd5e1;
        border-radius: 5px;
        padding: 14px 16px;
        color: #111827;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
        box-shadow: inset 0 0 18px rgba(15, 23, 42, 0.08);
      }
      .vl-gov-id-stripe {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #ffffff 0%, #1d4ed8 50%, #dc2626 100%);
      }
      .vl-gov-id-serial {
        font-family: 'Times New Roman', serif;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.8px;
        color: #991b1b;
        text-align: center;
      }
      .vl-gov-id-org-head {
        font-family: 'Times New Roman', serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.6px;
        color: #1e293b;
        text-transform: uppercase;
        text-align: center;
        border-bottom: 1px solid rgba(30, 41, 59, 0.25);
        padding-bottom: 5px;
      }
      .vl-gov-id-photo-box {
        width: 96px;
        height: 124px;
        background: #e5e7eb;
        border: 1px solid #94a3b8;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
        overflow: hidden;
        flex-shrink: 0;
      }
      .vl-gov-id-field {
        display: flex;
        flex-direction: column;
        border-bottom: 1px solid rgba(15, 23, 42, 0.28);
        padding-bottom: 2px;
        margin-bottom: 6px;
      }
      .vl-gov-id-field-val {
        font-family: 'Times New Roman', serif;
        font-size: 13px;
        font-weight: 700;
        color: #0f172a;
        letter-spacing: 0.3px;
      }
      .vl-gov-id-field-sub {
        font-family: 'Roboto', sans-serif;
        font-size: 8.5px;
        font-weight: 400;
        color: #64748b;
        text-align: center;
        margin-top: 1px;
      }
    `;
    document.head.appendChild(style);
  }

  // Нативные пресеты для движка VLCharacters (100% работают и мгновенно меняют одежду на карте)
  const GOV_UNIFORM_PRESETS = {
    gov_m_grey_pullover: {
      name: '[М] Серый костюм с чёрным пуловером',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#8c857e', lapelColor: '#6e6862', shirtColor: '#dbeafe', tieColor: '#18181b', sleeveColor: '#8c857e' },
      legs: { type: 'trousers', color: '#78716c' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_black_redtie: {
      name: '[М] Чёрный костюм с красным галстуком',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#14161a', lapelColor: '#090a0d', shirtColor: '#cbd5e1', tieColor: '#dc2626', sleeveColor: '#14161a' },
      legs: { type: 'trousers', color: '#1f2228' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_black_pinstripe: {
      name: '[М] Чёрный костюм-тройка с белой рубашкой',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#111216', lapelColor: '#090a0c', shirtColor: '#f8fafc', tieColor: '#18181b', sleeveColor: '#111216' },
      legs: { type: 'trousers', color: '#111216' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_navy_open: {
      name: '[М] Тёмно-синий костюм с белой рубашкой',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#1e3a8a', lapelColor: '#172554', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#1e3a8a' },
      legs: { type: 'trousers', color: '#172554' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_olive_suit: {
      name: '[М] Оливково-серый классический костюм',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#4b5548', lapelColor: '#374135', shirtColor: '#e2e8f0', tieColor: '#111827', sleeveColor: '#4b5548' },
      legs: { type: 'trousers', color: '#272c26' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_blue_stripe: {
      name: '[М] Синий пиджак с красным галстуком',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#1d4ed8', lapelColor: '#1e3a8a', shirtColor: '#f1f5f9', tieColor: '#dc2626', sleeveColor: '#1d4ed8' },
      legs: { type: 'trousers', color: '#1e3a8a' },
      feet: { type: 'dress_shoes', color: '#5c2d16', soleColor: '#291207' },
    },
    gov_m_fso_tactical: {
      name: '[М] Тактическая форма ФСО (чёрная с кепкой)',
      head: { type: 'cap', color: '#0b0d11', visorColor: '#050608' },
      top: { type: 'tactical_vest', color: '#111318', vestColor: '#1e222b', shirtColor: '#0b0d11', sleeveColor: '#111318' },
      legs: { type: 'cargo_pants', color: '#111318', pocketColor: '#090a0d' },
      feet: { type: 'combat_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_m_blue_parade: {
      name: '[М] Синий ведомственный китель с фуражкой',
      head: { type: 'police_cap', color: '#174978', bandColor: '#0f172a', visorColor: '#05070c', badgeColor: '#facc15' },
      top: { type: 'uniform_tunic', color: '#174978', collarColor: '#facc15', shirtColor: '#f8fafc', tieColor: '#0f172a', badgeColor: '#facc15', sleeveColor: '#174978' },
      legs: { type: 'uniform_pants', color: '#174978', stripeColor: '#38bdf8' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_f_white_skirt: {
      name: '[Ж] Белая блузка и чёрные брюки/юбка',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#f8fafc', lapelColor: '#e2e8f0', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#f8fafc' },
      legs: { type: 'trousers', color: '#14161a' },
      feet: { type: 'dress_shoes', color: '#14161a', soleColor: '#090a0d' },
    },
    gov_f_black_glasses: {
      name: '[Ж] Чёрный деловой костюм с белой блузой',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#18181b', lapelColor: '#09090b', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#18181b' },
      legs: { type: 'trousers', color: '#18181b' },
      feet: { type: 'dress_shoes', color: '#18181b', soleColor: '#09090b' },
    },
    gov_f_dark_skirt_pin: {
      name: '[Ж] Графитовый жакет с белой блузкой',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#334155', lapelColor: '#1e293b', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#334155' },
      legs: { type: 'trousers', color: '#1e293b' },
      feet: { type: 'dress_shoes', color: '#18181b', soleColor: '#09090b' },
    },
    gov_f_beige_suit: {
      name: '[Ж] Бежевый классический деловой костюм',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#c2ae95', lapelColor: '#9c8870', shirtColor: '#f5efe6', tieColor: 'none', sleeveColor: '#c2ae95' },
      legs: { type: 'trousers', color: '#b8a48c' },
      feet: { type: 'dress_shoes', color: '#9c8870', soleColor: '#6e5d49' },
    },
    gov_f_fso_tactical: {
      name: '[Ж] Тактическая форма ФСО (бронежилет)',
      head: { type: 'cap', color: '#0b0d11', visorColor: '#050608' },
      top: { type: 'tactical_vest', color: '#181b22', vestColor: '#272c38', shirtColor: '#090a0d', sleeveColor: '#181b22' },
      legs: { type: 'cargo_pants', color: '#111318', pocketColor: '#090a0d' },
      feet: { type: 'combat_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_f_blue_pilotka: {
      name: '[Ж] Синий ведомственный китель с фуражкой',
      head: { type: 'police_cap', color: '#174978', bandColor: '#0f172a', visorColor: '#05070c', badgeColor: '#38bdf8' },
      top: { type: 'uniform_tunic', color: '#174978', collarColor: '#38bdf8', shirtColor: '#f8fafc', tieColor: '#0f172a', badgeColor: '#facc15', sleeveColor: '#174978' },
      legs: { type: 'uniform_pants', color: '#174978', stripeColor: '#38bdf8' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
  };

  const GOV_EPAULETTES_CATALOG = [
    { id: 'jurist_3', name: 'Юрист 3-го класса', kind: 'stripes', stripes: 1, stars: 2, starSize: 'small' },
    { id: 'jurist_2', name: 'Юрист 2-го класса', kind: 'stripes', stripes: 1, stars: 3, starSize: 'small' },
    { id: 'jurist_1', name: 'Юрист 1-го класса', kind: 'stripes', stripes: 1, stars: 4, starSize: 'small' },
    { id: 'ml_sovetnik', name: 'Мл. советник юстиции', kind: 'stripes', stripes: 2, stars: 1, starSize: 'med' },
    { id: 'sovetnik', name: 'Советник юстиции', kind: 'stripes', stripes: 2, stars: 2, starSize: 'med' },
    { id: 'st_sovetnik', name: 'Ст. советник юстиции', kind: 'stripes', stripes: 2, stars: 3, starSize: 'med' },
    { id: 'gos_sovetnik_3', name: 'Государственный советник юстиции 3-го класса', kind: 'general', stars: 1, eagle: false },
    { id: 'gos_sovetnik_2', name: 'Государственный советник юстиции 2-го класса', kind: 'general', stars: 2, eagle: false },
    { id: 'gos_sovetnik_1', name: 'Государственный советник юстиции 1-го класса', kind: 'general', stars: 3, eagle: false },
    { id: 'deistv_gos_sovetnik', name: 'Действительный государственный советник юстиции', kind: 'general', stars: 1, eagle: true },
  ];

  const VLGovUniformsAndEpaulettes = {
    epCanvasCache: {},
    epDataUrlCache: {},

    init() {
      injectGovBadgeStyles();
      this.createModalsDOM();
      this.createMinimapEpaulettesHUD();
      this.hookVLGovFaction();
      this.hookRadialAndDocuments();
      this.bindEvents();
    },

    getPlayer() {
      return window.VLCharacters?.player || window.VLCore?.player || null;
    },

    getEntityName(ent) {
      if (!ent) return 'Неизвестный';
      return ent._realShortName || ent._realName || ent.shortName || ent.name || 'Денис Вишневский';
    },

    // Чистое нативное применение формы к персонажу (без поломок рендера!)
    applyUniformToEntity(target, presetId) {
      const preset = GOV_UNIFORM_PRESETS[presetId];
      if (!target || !preset) return;

      if (window.VLCharacters?.presets) {
        VLCharacters.presets[presetId] = JSON.parse(JSON.stringify(preset));
      }

      const applyToObj = (obj) => {
        if (!obj) return;
        obj.govUniformId = presetId;
        obj.outfitKey = presetId;
        if (!obj.appearance) obj.appearance = {};
        obj.appearance.head = JSON.parse(JSON.stringify(preset.head));
        obj.appearance.top = JSON.parse(JSON.stringify(preset.top));
        obj.appearance.legs = JSON.parse(JSON.stringify(preset.legs));
        obj.appearance.feet = JSON.parse(JSON.stringify(preset.feet));
        if (typeof window.VLCharacters?.setOutfit === 'function') {
          try { VLCharacters.setOutfit(obj, presetId); } catch (e) {}
        }
      };

      applyToObj(target);
      const p = this.getPlayer();
      if (target === p || Number(target.id) === Number(p?.id || 1)) {
        applyToObj(window.VLCharacters?.player);
        applyToObj(window.VLCore?.player);
      }
    },

    applyEpaulettesToEntity(target, epId) {
      if (!target) return;
      const val = (!epId || epId === 'none') ? null : epId;
      target.factionEpaulettes = val;
      const p = this.getPlayer();
      if (target === p || Number(target.id) === Number(p?.id || 1)) {
        if (window.VLCharacters?.player) VLCharacters.player.factionEpaulettes = val;
        if (window.VLCore?.player) VLCore.player.factionEpaulettes = val;
        this.updateMinimapEpaulettesHUD();
      }
    },

    createMinimapEpaulettesHUD() {
      if (document.getElementById('vl-minimap-ep-hud')) return;
      const hud = document.createElement('div');
      hud.className = 'vl-minimap-ep-hud';
      hud.id = 'vl-minimap-ep-hud';
      document.body.appendChild(hud);
      this.updateMinimapEpaulettesHUD();
    },

    updateMinimapEpaulettesHUD() {
      const hud = document.getElementById('vl-minimap-ep-hud');
      if (!hud) return;
      const p = this.getPlayer();
      const epId = p?.factionEpaulettes;
      if (!epId || epId === 'none') {
        hud.classList.remove('visible');
        hud.innerHTML = '';
        return;
      }
      const ep = GOV_EPAULETTES_CATALOG.find((x) => x.id === epId);
      if (!ep) {
        hud.classList.remove('visible');
        return;
      }
      const imgUrl = this.getEpauletteDataUrl(ep);
      hud.innerHTML =
        '<div class="vl-minimap-ep-pair">' +
          '<img src="' + imgUrl + '" style="width:44px; height:18px; object-fit:contain;" />' +
          '<img src="' + imgUrl + '" style="width:44px; height:18px; object-fit:contain;" />' +
        '</div>' +
        '<div class="vl-minimap-ep-title">' + ep.name + '</div>';
      hud.classList.add('visible');
    },
    buildEpauletteHDCanvas(ep) {
      if (this.epCanvasCache[ep.id]) return this.epCanvasCache[ep.id];

      const W = 260;
      const H = 104;
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const ctx = c.getContext('2d');

      const pad = 6;
      const x0 = pad;
      const y0 = pad;
      const w = W - pad * 2;
      const h = H - pad * 2;
      const tipX = x0 + w - 26;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(tipX, y0);
      ctx.lineTo(x0 + w, y0 + h * 0.5);
      ctx.lineTo(tipX, y0 + h);
      ctx.lineTo(x0, y0 + h);
      ctx.closePath();

      const goldBorder = ctx.createLinearGradient(0, y0, 0, y0 + h);
      goldBorder.addColorStop(0, '#fef08a');
      goldBorder.addColorStop(0.5, '#eab308');
      goldBorder.addColorStop(1, '#a16207');
      ctx.fillStyle = goldBorder;
      ctx.fill();

      const inset = 5.5;
      ctx.beginPath();
      ctx.moveTo(x0 + inset, y0 + inset);
      ctx.lineTo(tipX - 2, y0 + inset);
      ctx.lineTo(x0 + w - inset - 2, y0 + h * 0.5);
      ctx.lineTo(tipX - 2, y0 + h - inset);
      ctx.lineTo(x0 + inset, y0 + h - inset);
      ctx.closePath();

      const clothGrad = ctx.createLinearGradient(0, y0, 0, y0 + h);
      clothGrad.addColorStop(0, '#1e3a6e');
      clothGrad.addColorStop(0.5, '#152952');
      clothGrad.addColorStop(1, '#0d1b38');
      ctx.fillStyle = clothGrad;
      ctx.fill();

      ctx.save();
      ctx.clip();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      for (let tx = x0; tx < x0 + w; tx += 4) {
        ctx.beginPath();
        ctx.moveTo(tx, y0);
        ctx.lineTo(tx - 16, y0 + h);
        ctx.stroke();
      }

      if (ep.kind === 'stripes') {
        const stripeCol = '#2d8a68';
        const stripeEdge = '#eab308';
        if (ep.stripes === 1) {
          ctx.fillStyle = stripeCol;
          ctx.fillRect(x0 + inset, y0 + h * 0.5 - 4.5, w - 34, 9);
          ctx.strokeStyle = stripeEdge;
          ctx.lineWidth = 1;
          ctx.strokeRect(x0 + inset, y0 + h * 0.5 - 4.5, w - 34, 9);
        } else {
          [y0 + h * 0.33, y0 + h * 0.67].forEach((sy) => {
            ctx.fillStyle = stripeCol;
            ctx.fillRect(x0 + inset, sy - 4, w - 34, 8);
            ctx.strokeStyle = stripeEdge;
            ctx.lineWidth = 1;
            ctx.strokeRect(x0 + inset, sy - 4, w - 34, 8);
          });
        }
      } else {
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.42)';
        ctx.lineWidth = 1.6;
        for (let gx = x0 + 10; gx < tipX - 6; gx += 12) {
          ctx.beginPath();
          ctx.moveTo(gx, y0 + 10);
          ctx.lineTo(gx + 6, y0 + h * 0.5);
          ctx.lineTo(gx, y0 + h - 10);
          ctx.stroke();
        }
      }
      ctx.restore();

      if (ep.kind === 'stripes') {
        const btnX = tipX - 10;
        const btnY = y0 + h * 0.5;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
        ctx.beginPath();
        ctx.arc(btnX + 1.5, btnY + 2, 11, 0, Math.PI * 2);
        ctx.fill();

        const btnGrad = ctx.createRadialGradient(btnX - 3, btnY - 3, 1.5, btnX, btnY, 10.5);
        btnGrad.addColorStop(0, '#fef9c3');
        btnGrad.addColorStop(0.55, '#eab308');
        btnGrad.addColorStop(1, '#854d0e');
        ctx.fillStyle = btnGrad;
        ctx.beginPath();
        ctx.arc(btnX, btnY, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#713f12';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      const drawFacetedStar = (cx, cy, outerR) => {
        const innerR = outerR * 0.42;
        ctx.save();
        ctx.translate(cx, cy);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          const px = Math.cos(a) * r + 2;
          const py = Math.sin(a) * r + 2.5;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        const pts = [];
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
        }

        for (let i = 0; i < 10; i++) {
          const p1 = pts[i];
          const p2 = pts[(i + 1) % 10];
          ctx.fillStyle = i % 2 === 0 ? '#fef08a' : '#ca8a04';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.closePath();
          ctx.fill();
        }

        ctx.strokeStyle = '#713f12';
        ctx.lineWidth = 1;
        ctx.beginPath();
        pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.closePath();
        ctx.stroke();

        ctx.restore();
      };

      const rSmall = 11.5;
      const rMed = 14.5;
      const rBig = 18.5;

      if (ep.id === 'jurist_3') {
        drawFacetedStar(x0 + 38, y0 + h * 0.30, rSmall);
        drawFacetedStar(x0 + 38, y0 + h * 0.70, rSmall);
      } else if (ep.id === 'jurist_2') {
        drawFacetedStar(x0 + 36, y0 + h * 0.30, rSmall);
        drawFacetedStar(x0 + 36, y0 + h * 0.70, rSmall);
        drawFacetedStar(x0 + 76, y0 + h * 0.50, rSmall);
      } else if (ep.id === 'jurist_1') {
        drawFacetedStar(x0 + 34, y0 + h * 0.30, rSmall);
        drawFacetedStar(x0 + 34, y0 + h * 0.70, rSmall);
        drawFacetedStar(x0 + 72, y0 + h * 0.50, rSmall);
        drawFacetedStar(x0 + 112, y0 + h * 0.50, rSmall);
      } else if (ep.id === 'ml_sovetnik') {
        drawFacetedStar(x0 + 74, y0 + h * 0.50, rMed);
      } else if (ep.id === 'sovetnik') {
        drawFacetedStar(x0 + 44, y0 + h * 0.33, rMed);
        drawFacetedStar(x0 + 44, y0 + h * 0.67, rMed);
      } else if (ep.id === 'st_sovetnik') {
        drawFacetedStar(x0 + 42, y0 + h * 0.33, rMed);
        drawFacetedStar(x0 + 42, y0 + h * 0.67, rMed);
        drawFacetedStar(x0 + 86, y0 + h * 0.50, rMed);
      } else if (ep.id === 'gos_sovetnik_3') {
        drawFacetedStar(x0 + 84, y0 + h * 0.50, rBig);
      } else if (ep.id === 'gos_sovetnik_2') {
        drawFacetedStar(x0 + 56, y0 + h * 0.50, rBig);
        drawFacetedStar(x0 + 114, y0 + h * 0.50, rBig);
      } else if (ep.id === 'gos_sovetnik_1') {
        drawFacetedStar(x0 + 46, y0 + h * 0.50, rBig);
        drawFacetedStar(x0 + 96, y0 + h * 0.50, rBig);
        drawFacetedStar(x0 + 146, y0 + h * 0.50, rBig);
      } else if (ep.id === 'deistv_gos_sovetnik') {
        drawFacetedStar(x0 + 50, y0 + h * 0.50, rBig + 1);
        const ex = x0 + 132;
        const ey = y0 + h * 0.50;
        ctx.save();
        ctx.translate(ex, ey);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
        ctx.beginPath();
        ctx.ellipse(2, 2.5, 28, 22, 0, 0, Math.PI * 2);
        ctx.fill();

        const eagleGrad = ctx.createLinearGradient(-26, -20, 26, 20);
        eagleGrad.addColorStop(0, '#fef9c3');
        eagleGrad.addColorStop(0.5, '#eab308');
        eagleGrad.addColorStop(1, '#92400e');
        ctx.fillStyle = eagleGrad;
        ctx.strokeStyle = '#713f12';
        ctx.lineWidth = 1.4;

        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(14, -22);
        ctx.lineTo(27, -14);
        ctx.lineTo(25, -4);
        ctx.lineTo(28, 3);
        ctx.lineTo(22, 11);
        ctx.lineTo(11, 14);
        ctx.lineTo(6, 22);
        ctx.lineTo(0, 18);
        ctx.lineTo(-6, 22);
        ctx.lineTo(-11, 14);
        ctx.lineTo(-22, 11);
        ctx.lineTo(-28, 3);
        ctx.lineTo(-25, -4);
        ctx.lineTo(-27, -14);
        ctx.lineTo(-14, -22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.roundRect(-5, -6, 10, 13, 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(-6.5, -15, 3.8, 0, Math.PI * 2);
        ctx.arc(6.5, -15, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, -21, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();
      }

      ctx.restore();
      this.epCanvasCache[ep.id] = c;
      return c;
    },

    getEpauletteDataUrl(ep) {
      if (this.epDataUrlCache[ep.id]) return this.epDataUrlCache[ep.id];
      const canvas = this.buildEpauletteHDCanvas(ep);
      this.epDataUrlCache[ep.id] = canvas.toDataURL('image/png');
      return this.epDataUrlCache[ep.id];
    },

    renderUniformSwatchHtml(preset) {
      const jacket = preset.top?.color || '#18181b';
      const shirt = preset.top?.shirtColor || '#f8fafc';
      const tie = preset.top?.tieColor && preset.top.tieColor !== 'none' ? preset.top.tieColor : null;
      const pants = preset.legs?.color || '#18181b';
      const hat = preset.head?.type && preset.head.type !== 'none' ? preset.head.color : null;

      return (
        '<div class="vl-uni-swatch">' +
          (hat ? '<div style="height:12px; background:' + hat + '; border-bottom:2px solid #facc15;"></div>' : '') +
          '<div style="flex:1; background:' + jacket + '; position:relative; display:flex; justify-content:center;">' +
            '<div style="width:16px; height:26px; background:' + shirt + '; clip-path:polygon(0 0, 100% 0, 50% 100%);"></div>' +
            (tie ? '<div style="position:absolute; top:2px; width:5px; height:22px; background:' + tie + '; clip-path:polygon(20% 0, 80% 0, 100% 80%, 50% 100%, 0 80%);"></div>' : '') +
          '</div>' +
          '<div style="height:28px; background:' + pants + '; border-top:1px solid rgba(0,0,0,0.4);"></div>' +
        '</div>'
      );
    },

    hookVLGovFaction() {
      const attach = () => {
        if (window.VLCharacters?.presets) {
          Object.entries(GOV_UNIFORM_PRESETS).forEach(([id, preset]) => {
            VLCharacters.presets[id] = JSON.parse(JSON.stringify(preset));
          });
        }

        if (window.VLGovFaction) {
          Object.entries(GOV_UNIFORM_PRESETS).forEach(([id, preset]) => {
            VLGovFaction.registerUniform({ id, name: preset.name });
          });

          VLGovFaction.epaulettesRegistry = [{ id: 'none', name: 'Снять погоны (Без погон)' }];
          GOV_EPAULETTES_CATALOG.forEach((ep) => {
            VLGovFaction.registerEpaulettes({ id: ep.id, name: ep.name });
          });

          if (!VLGovFaction.factionRightsDef.some((r) => r.key === 'chimes')) {
            VLGovFaction.factionRightsDef.push({
              key: 'chimes',
              label: 'Куранты (бой Кремлёвских курантов)',
              desc: 'Запуск полноэкранного боя Кремлёвских курантов для всего мира',
            });
            const maxR = VLGovFaction.getMaxRank();
            if (VLGovFaction.rankPermissions[maxR]) {
              VLGovFaction.rankPermissions[maxR].chimes = true;
            }
          }

          if (!VLGovFaction.renderMainTablet._chimesBtnHook) {
            const origRenderMain = VLGovFaction.renderMainTablet.bind(VLGovFaction);
            VLGovFaction.renderMainTablet = function (tablet) {
              origRenderMain(tablet);
              const sidebar = tablet.querySelector('.vl-gov-sidebar');
              const leaderBtn = document.getElementById('vl-gov-leader-btn');
              if (sidebar && !document.getElementById('vl-gov-chimes-card')) {
                const card = document.createElement('div');
                card.className = 'vl-gov-side-card blue';
                card.id = 'vl-gov-chimes-card';
                card.style.background = 'linear-gradient(180deg, #7f1d1d 0%, #450a0a 100%)';
                card.style.borderColor = 'rgba(250, 204, 21, 0.45)';
                card.innerHTML =
                  '<div style="font-size:13px; font-weight:900; line-height:1.1; color:#fef08a;">КУРАНТЫ КРЕМЛЯ</div>' +
                  '<div style="font-size:9px; color:#fecaca;">Бой курантов на весь мир</div>' +
                  '<button type="button" class="vl-gov-btn slate" id="vl-gov-chimes-btn" style="border-color:rgba(250,204,21,0.4);">Куранты</button>';
                if (leaderBtn) sidebar.insertBefore(card, leaderBtn);
                else sidebar.appendChild(card);

                document.getElementById('vl-gov-chimes-btn').onclick = () => {
                  const p = this.getPlayer();
                  if (!this.hasGovPerm(p, 'chimes')) return this.denySystem();
                  if (window.VLGovChimesAndSky && typeof VLGovChimesAndSky.startGlobalChimes === 'function') {
                    VLGovChimesAndSky.startGlobalChimes();
                  }
                };
              }
            };
            VLGovFaction.renderMainTablet._chimesBtnHook = true;
          }

          if (!VLGovFaction.applyRankToMember._govUniHook) {
            const origApplyRank = VLGovFaction.applyRankToMember.bind(VLGovFaction);
            VLGovFaction.applyRankToMember = function (member, newRank) {
              origApplyRank(member, newRank);
              const r = Math.max(1, Number(member?.factionRank) || 1);
              const uniId = this.rankUniforms[r];
              if (uniId && GOV_UNIFORM_PRESETS[uniId]) {
                VLGovUniformsAndEpaulettes.applyUniformToEntity(member, uniId);
              }
            };
            VLGovFaction.applyRankToMember._govUniHook = true;
          }

          if (!VLGovFaction.openUniformPickerModal._picHook) {
            VLGovFaction.openUniformPickerModal = function (target) {
              const tName = VLGovUniformsAndEpaulettes.getEntityName(target);
              const cardsHtml = Object.entries(GOV_UNIFORM_PRESETS).map(([id, preset]) => {
                const isCur = target.govUniformId === id;
                return (
                  '<div class="vl-uni-card ' + (isCur ? 'active' : '') + '" data-pick-uni="' + id + '">' +
                    VLGovUniformsAndEpaulettes.renderUniformSwatchHtml(preset) +
                    '<div class="vl-uni-label">' + preset.name + '</div>' +
                  '</div>'
                );
              }).join('');

              this.openSubModal(
                '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                  '<div style="font-size:15px; font-weight:900; color:#fff;">СМЕНИТЬ ФОРМУ: ' + tName.toUpperCase() + '</div>' +
                  '<button type="button" class="vl-gov-btn outline" id="vl-uni-cancel">Закрыть</button>' +
                '</div>' +
                '<div class="vl-uni-grid">' + cardsHtml + '</div>'
              );
              document.getElementById('vl-uni-cancel').onclick = () => this.closeSubModal();
              document.querySelectorAll('[data-pick-uni]').forEach((card) => {
                card.onclick = () => {
                  const key = card.dataset.pickUni;
                  VLGovUniformsAndEpaulettes.applyUniformToEntity(target, key);
                  if (window.VLChat) VLChat.addMessage('[Правительство] Форма сотрудника ' + tName + ' изменена.', '#38BDF8');
                  this.closeSubModal();
                };
              });
            };
            VLGovFaction.openUniformPickerModal._picHook = true;
          }

          if (!VLGovFaction.openEpaulettesPickerModal._epFullHook) {
            VLGovFaction.openEpaulettesPickerModal = function (target) {
              const tName = VLGovUniformsAndEpaulettes.getEntityName(target);
              this.openSubModal(
                '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                  '<div style="font-size:15px; font-weight:900; color:#fff;">ПОГОНЫ: ' + tName.toUpperCase() + '</div>' +
                  '<button type="button" class="vl-gov-btn red" data-pick-ep="none">Снять погоны</button>' +
                '</div>' +
                '<div class="vl-ep-grid">' +
                  GOV_EPAULETTES_CATALOG.map((ep) => {
                    const isCur = target.factionEpaulettes === ep.id;
                    const imgUrl = VLGovUniformsAndEpaulettes.getEpauletteDataUrl(ep);
                    return (
                      '<button type="button" class="vl-ep-card ' + (isCur ? 'active' : '') + '" data-pick-ep="' + ep.id + '">' +
                        '<img src="' + imgUrl + '" style="width:110px; height:44px; object-fit:contain; flex-shrink:0;" />' +
                        '<span style="font-size:11.5px; font-weight:800; color:#f8fafc; line-height:1.25;">' + ep.name + '</span>' +
                      '</button>'
                    );
                  }).join('') +
                '</div>' +
                '<button type="button" class="vl-gov-btn outline" id="vl-ep-cancel">Закрыть</button>'
              );
              document.getElementById('vl-ep-cancel').onclick = () => this.closeSubModal();
              document.querySelectorAll('[data-pick-ep]').forEach((b) => {
                b.onclick = () => {
                  const chosen = b.dataset.pickEp;
                  VLGovUniformsAndEpaulettes.applyEpaulettesToEntity(target, chosen);
                  if (chosen === 'none') {
                    if (window.VLChat) VLChat.addMessage('[Правительство] Погоны с сотрудника ' + tName + ' сняты.', '#94A3B8');
                  } else {
                    const epObj = GOV_EPAULETTES_CATALOG.find((x) => x.id === chosen);
                    if (window.VLChat) VLChat.addMessage('[Правительство] Сотруднику ' + tName + ' выданы погоны: ' + (epObj?.name || chosen) + '.', '#FACC15');
                  }
                  this.closeSubModal();
                };
              });
            };
            VLGovFaction.openEpaulettesPickerModal._epFullHook = true;
          }
        } else {
          setTimeout(attach, 60);
        }
      };
      attach();
    },

    createModalsDOM() {
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-gov-id-overlay';
      overlay.id = 'vl-gov-id-overlay';
      overlay.innerHTML = '<div class="vl-gov-id-book" id="vl-gov-id-book"></div>';
      modalLayer.appendChild(overlay);
      overlay.addEventListener('mousedown', () => this.closeGovBadge());

      const epInsp = document.createElement('div');
      epInsp.className = 'vl-ep-inspect-overlay';
      epInsp.id = 'vl-ep-inspect-overlay';
      epInsp.innerHTML = '<div class="vl-ep-inspect-card" id="vl-ep-inspect-card"></div>';
      modalLayer.appendChild(epInsp);
      epInsp.addEventListener('mousedown', (e) => {
        if (e.target === epInsp) epInsp.classList.remove('open');
      });
    },

    openInspectEpaulettesModal(target) {
      if (!target) return;
      const tName = this.getEntityName(target);
      const epId = target.factionEpaulettes;
      if (!epId || epId === 'none') {
        if (window.VLChat) VLChat.addMessage('[Система] У гражданина ' + tName + ' отсутствуют погоны.', '#EF4444');
        return;
      }
      const ep = GOV_EPAULETTES_CATALOG.find((x) => x.id === epId);
      if (!ep) return;

      const overlay = document.getElementById('vl-ep-inspect-overlay');
      const card = document.getElementById('vl-ep-inspect-card');
      if (!overlay || !card) return;

      const imgUrl = this.getEpauletteDataUrl(ep);
      card.innerHTML =
        '<div style="font-size:12px; font-weight:800; color:#94a3b8; letter-spacing:0.6px; text-transform:uppercase;">ЗНАКИ РАЗЛИЧИЯ • ' + tName + '</div>' +
        '<div style="display:flex; gap:18px; align-items:center; justify-content:center; padding:12px 0;">' +
          '<img src="' + imgUrl + '" style="width:220px; height:88px; object-fit:contain; filter:drop-shadow(0 10px 22px rgba(0,0,0,0.85));" />' +
          '<img src="' + imgUrl + '" style="width:220px; height:88px; object-fit:contain; filter:drop-shadow(0 10px 22px rgba(0,0,0,0.85));" />' +
        '</div>' +
        '<div style="font-size:18px; font-weight:900; color:#facc15;">' + ep.name + '</div>' +
        '<div style="font-size:11px; color:#94a3b8;">Правительство Российской Федерации</div>' +
        '<button type="button" class="vl-gov-btn outline" id="vl-ep-insp-close" style="min-width:160px;">Закрыть</button>';

      overlay.classList.add('open');
      document.getElementById('vl-ep-insp-close').onclick = () => overlay.classList.remove('open');
    },

    renderDocumentPortraitHtml(entity) {
      const app = entity?.appearance || {};
      const jacket = app.top?.color || '#18181b';
      const shirt = app.top?.shirtColor || '#f8fafc';
      const tie = app.top?.tieColor && app.top.tieColor !== 'none' ? app.top.tieColor : null;

      return (
        '<svg width="96" height="124" viewBox="0 0 96 124">' +
          '<defs>' +
            '<linearGradient id="docBg" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#e5e7eb"/>' +
              '<stop offset="100%" stop-color="#cbd5e1"/>' +
            '</linearGradient>' +
            '<linearGradient id="faceShade" x1="0" y1="0" x2="1" y2="0">' +
              '<stop offset="0%" stop-color="#d8aa88"/>' +
              '<stop offset="50%" stop-color="#e8bfa0"/>' +
              '<stop offset="100%" stop-color="#cca07e"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<rect width="96" height="124" fill="url(#docBg)"/>' +
          '<path d="M10 124 C12 94, 26 86, 48 86 C70 86, 84 94, 86 124 Z" fill="' + jacket + '"/>' +
          '<polygon points="36,86 48,116 60,86" fill="' + shirt + '"/>' +
          '<polygon points="34,86 44,114 39,116 29,90" fill="#090d16" opacity="0.45"/>' +
          '<polygon points="62,86 52,114 57,116 67,90" fill="#090d16" opacity="0.45"/>' +
          (tie ? '<polygon points="45.5,89 50.5,89 52,114 48,119 44,114" fill="' + tie + '"/>' : '') +
          '<rect x="41" y="70" width="14" height="18" rx="4" fill="#d4a482"/>' +
          '<path d="M32 46 C32 28, 64 28, 64 46 C64 62, 57 74, 48 74 C39 74, 32 62, 32 46 Z" fill="url(#faceShade)"/>' +
          '<path d="M32 44 C32 26, 64 26, 64 44 C61 34, 35 34, 32 44 Z" fill="#2c1e16"/>' +
          '<path d="M37 45 L44 46 M52 46 L59 45" stroke="#291d16" stroke-width="1.6" stroke-linecap="round"/>' +
          '<ellipse cx="41" cy="49" rx="2.3" ry="1.4" fill="#ffffff"/>' +
          '<ellipse cx="55" cy="49" rx="2.3" ry="1.4" fill="#ffffff"/>' +
          '<circle cx="41" cy="49" r="1.2" fill="#1e293b"/>' +
          '<circle cx="55" cy="49" r="1.2" fill="#1e293b"/>' +
          '<path d="M48 49 L47 57 L49.5 57.5" stroke="#b58363" stroke-width="1.1" fill="none"/>' +
          '<path d="M43 63.5 Q48 65 53 63.5" stroke="#9a644a" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
        '</svg>'
      );
    },

    openGovBadge(holderEntity) {
      const ent = holderEntity || this.getPlayer();
      const tName = this.getEntityName(ent);
      if (!ent || ent.factionId !== 'gov') {
        if (window.VLChat) VLChat.addMessage('[Система] У гражданина ' + tName + ' нет служебного удостоверения.', '#EF4444');
        return;
      }

      const overlay = document.getElementById('vl-gov-id-overlay');
      const book = document.getElementById('vl-gov-id-book');
      if (!overlay || !book) return;

      const parts = tName.split(/\s+/);
      const firstName = parts[0] || 'Денис';
      const lastName = parts[1] || 'Вишневский';
      const rNum = Number(ent.factionRank) || 1;
      const rankTitle = window.VLGovFaction?.ranks?.[rNum] || ent.factionRankTitle || 'Государственный служащий';
      const deptTitle = ent.factionDept || 'Аппарат Губернатора';
      const serialNum = String(Number(ent.id) || 1).padStart(6, '0');
      const issueDate = window.VLTime ? VLTime.getState().dateStr : '01.01.2027';

      const coatOfArmsSvg =
        '<svg width="64" height="64" viewBox="0 0 100 100" style="margin:2px auto; display:block;">' +
          '<circle cx="50" cy="50" r="44" fill="none" stroke="#b45309" stroke-width="2"/>' +
          '<path d="M22 54 Q36 24 50 40 Q64 24 78 54 Q64 66 50 78 Q36 66 22 54 Z" fill="#ca8a04" stroke="#78350f" stroke-width="1.5"/>' +
          '<rect x="44" y="42" width="12" height="15" rx="2" fill="#dc2626" stroke="#78350f" stroke-width="1"/>' +
          '<circle cx="43" cy="30" r="4.5" fill="#eab308" stroke="#78350f" stroke-width="1"/>' +
          '<circle cx="57" cy="30" r="4.5" fill="#eab308" stroke="#78350f" stroke-width="1"/>' +
          '<circle cx="50" cy="22" r="3.5" fill="#facc15" stroke="#78350f" stroke-width="1"/>' +
        '</svg>';

      const blueStampSvg =
        '<svg width="74" height="74" viewBox="0 0 80 80" style="position:absolute; left:68px; bottom:18px; opacity:0.68; transform:rotate(-11deg); pointer-events:none;">' +
          '<circle cx="40" cy="40" r="36" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>' +
          '<circle cx="40" cy="40" r="31" fill="none" stroke="#1d4ed8" stroke-width="0.9" stroke-dasharray="3,2"/>' +
          '<circle cx="40" cy="40" r="18" fill="none" stroke="#1d4ed8" stroke-width="1.2"/>' +
          '<text x="40" y="38" text-anchor="middle" fill="#1d4ed8" font-size="6.2" font-family="Times New Roman, serif" font-weight="700">ПРАВИТЕЛЬСТВО</text>' +
          '<text x="40" y="46" text-anchor="middle" fill="#1d4ed8" font-size="5.5" font-family="Times New Roman, serif">ПРИМОРСКОГО КРАЯ</text>' +
        '</svg>';

      book.innerHTML =
        '<div class="vl-gov-id-spine"></div>' +
        '<div class="vl-gov-id-page">' +
          '<div class="vl-gov-id-stripe"></div>' +
          '<div class="vl-gov-id-org-head">РОССИЙСКАЯ ФЕДЕРАЦИЯ<br/>ПРАВИТЕЛЬСТВО ПРИМОРСКОГО КРАЯ</div>' +
          coatOfArmsSvg +
          '<div style="font-family:\'Times New Roman\', serif; font-size:10px; text-align:center; color:#334155; line-height:1.35;">' +
            'Предъявитель настоящего удостоверения<br/>является государственным служащим<br/>органов исполнительной власти' +
          '</div>' +
          '<div style="display:flex; justify-content:space-between; align-items:flex-end; border-top:1px solid rgba(15,23,42,0.2); padding-top:6px; font-size:9.5px; color:#475569;">' +
            '<span>Дата выдачи: <strong>' + issueDate + '</strong></span>' +
            '<span>Действительно бессрочно</span>' +
          '</div>' +
          blueStampSvg +
        '</div>' +
        '<div class="vl-gov-id-page">' +
          '<div class="vl-gov-id-stripe"></div>' +
          '<div class="vl-gov-id-serial">УДОСТОВЕРЕНИЕ № 25 ПР ' + serialNum + '</div>' +
          '<div style="display:flex; gap:12px; align-items:flex-start; margin-top:4px;">' +
            '<div class="vl-gov-id-photo-box">' + this.renderDocumentPortraitHtml(ent) + '</div>' +
            '<div style="flex:1; display:flex; flex-direction:column;">' +
              '<div class="vl-gov-id-field">' +
                '<span class="vl-gov-id-field-val">' + lastName.toUpperCase() + '</span>' +
                '<span class="vl-gov-id-field-sub">(фамилия)</span>' +
              '</div>' +
              '<div class="vl-gov-id-field">' +
                '<span class="vl-gov-id-field-val">' + firstName.toUpperCase() + '</span>' +
                '<span class="vl-gov-id-field-sub">(имя, отчество)</span>' +
              '</div>' +
              '<div class="vl-gov-id-field">' +
                '<span class="vl-gov-id-field-val" style="font-size:11.5px;">' + rankTitle + '</span>' +
                '<span class="vl-gov-id-field-sub">(должность / классный чин)</span>' +
              '</div>' +
              '<div class="vl-gov-id-field" style="margin-bottom:0;">' +
                '<span class="vl-gov-id-field-val" style="font-size:11px;">' + deptTitle + '</span>' +
                '<span class="vl-gov-id-field-sub">(структурное подразделение)</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex; justify-content:space-between; align-items:center; font-size:9px; color:#475569; border-top:1px solid rgba(15,23,42,0.2); padding-top:5px;">' +
            '<span>Губернатор края: <em>Вишневский Д.</em></span>' +
            '<span>[ЛКМ / ESC — закрыть]</span>' +
          '</div>' +
        '</div>';

      book.classList.remove('closing', 'revealed');
      overlay.classList.add('open');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          book.classList.add('revealed');
        });
      });
    },

    closeGovBadge() {
      const overlay = document.getElementById('vl-gov-id-overlay');
      const book = document.getElementById('vl-gov-id-book');
      if (!overlay || !book || !overlay.classList.contains('open')) return;

      book.classList.remove('revealed');
      book.classList.add('closing');
      setTimeout(() => {
        overlay.classList.remove('open');
        book.classList.remove('closing');
      }, 260);
    },

    // Перехват главного колеса взаимодействия (VLRadial.openForTarget / getPersonInteractMenu)
    hookRadialAndDocuments() {
      const injectItemsToMenu = (menu, target) => {
        if (!menu || !Array.isArray(menu.items)) return;
        if (menu.items.some((it) => it && it.id === 'person_inspect_epaulettes')) return;

        const p = this.getPlayer();
        const pName = this.getEntityName(p);
        const tName = this.getEntityName(target);

        menu.items.push({
          id: 'person_inspect_epaulettes',
          label: 'Посмотреть погоны',
          color: '#EAB308',
          icon: 'epaulettes',
          action: () => {
            VLGovUniformsAndEpaulettes.openInspectEpaulettesModal(target);
            window.VLRadial?.clearTargetHighlight?.();
          },
        });

        menu.items.push({
          id: 'person_inspect_badge',
          label: 'Посмотреть удостоверение',
          color: '#3B82F6',
          icon: 'badge_id',
          action: () => {
            VLGovUniformsAndEpaulettes.openGovBadge(target);
            window.VLRadial?.clearTargetHighlight?.();
          },
        });

        if (p && p.factionId === 'gov') {
          menu.items.push({
            id: 'person_show_docs_anim',
            label: 'Показать документы',
            color: '#4F46E5',
            icon: 'badge_id',
            action: () => {
              if (window.VLChat) {
                VLChat.addMessage('* ' + pName + ' достал из кармана и показал служебное удостоверение ' + tName + '.', '#E09EFF');
              }
              window.VLRadial?.clearTargetHighlight?.();
            },
          });
        }
      };

      const setup = () => {
        if (window.VLBus && !this._busBound) {
          this._busBound = true;
          VLBus.on('ui:open_doc', (docType) => {
            const p = this.getPlayer();
            if (docType === 'service_id' && p && p.factionId === 'gov') {
              document.getElementById('vl-doc-overlay')?.classList.remove('open');
              this.openGovBadge(p);
            }
          });
        }

        if (window.VLRadial) {
          if (typeof VLRadial.getPersonInteractMenu === 'function' && !VLRadial.getPersonInteractMenu._govHooked) {
            const origPerson = VLRadial.getPersonInteractMenu.bind(VLRadial);
            VLRadial.getPersonInteractMenu = function (target) {
              const menu = origPerson(target);
              injectItemsToMenu(menu, target);
              return menu;
            };
            VLRadial.getPersonInteractMenu._govHooked = true;
          }

          if (typeof VLRadial.openForTarget === 'function' && !VLRadial.openForTarget._govHooked) {
            const origOpenTarget = VLRadial.openForTarget.bind(VLRadial);
            VLRadial.openForTarget = function (target, ...rest) {
              const res = origOpenTarget(target, ...rest);
              if (target && (target.name || target.shortName || target.id) && !target.plate && !target.model) {
                injectItemsToMenu(this.currentMenu || this.menu, target);
              }
              return res;
            };
            VLRadial.openForTarget._govHooked = true;
          }
        } else {
          setTimeout(setup, 60);
        }
      };
      setup();
    },

    bindEvents() {
      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape') {
          const insp = document.getElementById('vl-ep-inspect-overlay');
          if (insp && insp.classList.contains('open')) {
            e.preventDefault();
            e.stopImmediatePropagation();
            insp.classList.remove('open');
            return;
          }
          const ov = document.getElementById('vl-gov-id-overlay');
          if (ov && ov.classList.contains('open')) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeGovBadge();
          }
        }
      }, true);
    },
  };

  window.VLGovUniformsAndEpaulettes = VLGovUniformsAndEpaulettes;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovUniformsAndEpaulettes.init());
  } else {
    VLGovUniformsAndEpaulettes.init();
  }
})();
