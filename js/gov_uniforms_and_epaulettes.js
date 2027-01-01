(function () {
  'use strict';

  function injectGovBadgeStyles() {
    const old = document.getElementById('vl-gov-badge-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-badge-styles';
    style.textContent = `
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
        background: rgba(11, 15, 26, 0.86);
        border: 1px solid rgba(250, 204, 21, 0.35);
        border-radius: 8px;
        padding: 6px 10px;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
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
        max-width: 145px;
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
      .vl-uni-preview {
        width: 86px;
        height: 124px;
        border-radius: 6px;
        background: radial-gradient(circle at 50% 35%, rgba(255,255,255,0.09) 0%, rgba(9,12,24,0.65) 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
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

      .vl-chimes-overlay {
        position: fixed;
        inset: 0;
        z-index: 95;
        display: none;
        background: #040814;
        pointer-events: auto;
        overflow: hidden;
      }
      .vl-chimes-overlay.open { display: block; }
      .vl-chimes-canvas { width: 100%; height: 100%; display: block; }
      .vl-chimes-close-btn {
        position: absolute;
        top: 18px;
        right: 22px;
        z-index: 98;
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #f8fafc;
        padding: 8px 16px;
        border-radius: 6px;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        backdrop-filter: blur(4px);
      }
      .vl-chimes-close-btn:hover { background: rgba(185, 28, 28, 0.85); }
      .vl-chimes-strike-badge {
        position: absolute;
        bottom: 26px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 98;
        background: rgba(10, 14, 28, 0.78);
        border: 1px solid rgba(250, 204, 21, 0.45);
        color: #fef08a;
        padding: 9px 22px;
        border-radius: 999px;
        font-family: 'Times New Roman', serif;
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 1px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.85);
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
  }
  const GOV_UNIFORM_PRESETS = {
    gov_m_grey_pullover: {
      name: '[М] Серый костюм с чёрным пуловером',
      govStyle: 'm_grey_pullover',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#8c857e', lapelColor: '#6e6862', shirtColor: '#dbeafe', tieColor: '#18181b', sleeveColor: '#8c857e' },
      legs: { type: 'trousers', color: '#78716c' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_black_redtie: {
      name: '[М] Чёрный костюм с красным галстуком',
      govStyle: 'm_black_redtie',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#14161a', lapelColor: '#090a0d', shirtColor: '#9ca3af', tieColor: '#b91c1c', sleeveColor: '#14161a' },
      legs: { type: 'trousers', color: '#1f2228' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_black_pinstripe: {
      name: '[М] Чёрный костюм-тройка в полоску',
      govStyle: 'm_black_pinstripe',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#111216', lapelColor: '#090a0c', shirtColor: '#f8fafc', tieColor: '#18181b', sleeveColor: '#111216' },
      legs: { type: 'trousers', color: '#111216' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_navy_open: {
      name: '[М] Тёмно-синий костюм с белой рубашкой',
      govStyle: 'm_navy_open',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#161e2e', lapelColor: '#0f1521', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#161e2e' },
      legs: { type: 'trousers', color: '#161e2e' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_olive_suit: {
      name: '[М] Оливково-серый классический костюм',
      govStyle: 'm_olive_suit',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#454a45', lapelColor: '#363b36', shirtColor: '#cbd5e1', tieColor: '#111827', sleeveColor: '#454a45' },
      legs: { type: 'trousers', color: '#1f2421' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_blue_stripe: {
      name: '[М] Синий полосатый пиджак с красным галстуком',
      govStyle: 'm_blue_stripe',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#1e3a8a', lapelColor: '#172554', shirtColor: '#f1f5f9', tieColor: '#dc2626', sleeveColor: '#1e3a8a' },
      legs: { type: 'trousers', color: '#172554' },
      feet: { type: 'dress_shoes', color: '#5c2d16', soleColor: '#291207' },
    },
    gov_m_fso_tactical: {
      name: '[М] Тактическая форма ФСО (чёрная с маской)',
      govStyle: 'm_fso_tactical',
      head: { type: 'cap', color: '#0b0d11', visorColor: '#050608' },
      top: { type: 'tactical_vest', color: '#111318', vestColor: '#181b22', shirtColor: '#0b0d11', sleeveColor: '#111318' },
      legs: { type: 'cargo_pants', color: '#111318', pocketColor: '#090a0d' },
      feet: { type: 'combat_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_m_blue_parade: {
      name: '[М] Синий ведомственный китель с фуражкой',
      govStyle: 'm_blue_parade',
      head: { type: 'police_cap', color: '#174978', bandColor: '#0f172a', visorColor: '#05070c', badgeColor: '#facc15' },
      top: { type: 'uniform_tunic', color: '#174978', collarColor: '#facc15', shirtColor: '#f8fafc', tieColor: '#0f172a', badgeColor: '#facc15', sleeveColor: '#174978' },
      legs: { type: 'uniform_pants', color: '#174978', stripeColor: '#38bdf8' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_f_white_skirt: {
      name: '[Ж] Белая блузка и чёрная юбка-карандаш',
      govStyle: 'f_white_skirt',
      isFemale: true,
      hairColor: '#4a3222',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#f8fafc', lapelColor: '#e2e8f0', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#f8fafc' },
      legs: { type: 'trousers', color: '#14161a' },
      feet: { type: 'dress_shoes', color: '#14161a', soleColor: '#090a0d' },
    },
    gov_f_black_glasses: {
      name: '[Ж] Чёрный брючный костюм и очки',
      govStyle: 'f_black_glasses',
      isFemale: true,
      hairColor: '#4a3222',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#18181b', lapelColor: '#09090b', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#18181b' },
      legs: { type: 'trousers', color: '#18181b' },
      feet: { type: 'dress_shoes', color: '#18181b', soleColor: '#09090b' },
    },
    gov_f_dark_skirt_pin: {
      name: '[Ж] Графитовый жакет с триколором и юбка',
      govStyle: 'f_dark_skirt_pin',
      isFemale: true,
      hairColor: '#4a3222',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#27272a', lapelColor: '#18181b', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#27272a' },
      legs: { type: 'trousers', color: '#27272a' },
      feet: { type: 'dress_shoes', color: '#18181b', soleColor: '#09090b' },
    },
    gov_f_beige_suit: {
      name: '[Ж] Бежевый классический брючный костюм',
      govStyle: 'f_beige_suit',
      isFemale: true,
      hairColor: '#4a3222',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#b8a48c', lapelColor: '#9c8870', shirtColor: '#f5efe6', tieColor: 'none', sleeveColor: '#b8a48c' },
      legs: { type: 'trousers', color: '#b8a48c' },
      feet: { type: 'dress_shoes', color: '#9c8870', soleColor: '#6e5d49' },
    },
    gov_f_fso_tactical: {
      name: '[Ж] Тактическая форма ФСО (шлем и бронежилет)',
      govStyle: 'f_fso_tactical',
      isFemale: true,
      hairColor: '#6b442a',
      head: { type: 'none' },
      top: { type: 'tactical_vest', color: '#111318', vestColor: '#1e222b', shirtColor: '#090a0d', sleeveColor: '#111318' },
      legs: { type: 'cargo_pants', color: '#111318', pocketColor: '#090a0d' },
      feet: { type: 'combat_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_f_blue_pilotka: {
      name: '[Ж] Синий китель, юбка и пилотка с кокардой',
      govStyle: 'f_blue_pilotka',
      isFemale: true,
      hairColor: '#1e1b18',
      head: { type: 'none' },
      top: { type: 'uniform_tunic', color: '#174978', collarColor: '#facc15', shirtColor: '#f8fafc', tieColor: '#0f172a', badgeColor: '#facc15', sleeveColor: '#174978' },
      legs: { type: 'trousers', color: '#174978' },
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
    uniformPreviewCache: {},
    showingAnimTimer: 0,
    chimesOpen: false,
    chimesRaf: null,
    chimesAudio: null,
    chimesStartTs: 0,
    chimesAudioStarted: false,

    init() {
      injectGovBadgeStyles();
      this.createModalsDOM();
      this.createMinimapEpaulettesHUD();
      this.hookVLGovFactionAndChimes();
      this.hookVLCharactersLiveRendering();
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

    getEntityAppearance(ent) {
      if (!ent) return null;
      if (ent.govUniformId && GOV_UNIFORM_PRESETS[ent.govUniformId]) return GOV_UNIFORM_PRESETS[ent.govUniformId];
      if (ent.outfitKey && GOV_UNIFORM_PRESETS[ent.outfitKey]) return GOV_UNIFORM_PRESETS[ent.outfitKey];
      if (ent.appearance && ent.appearance.govStyle) return ent.appearance;
      return null;
    },

    applyUniformToEntity(target, presetId) {
      const preset = GOV_UNIFORM_PRESETS[presetId];
      if (!target || !preset) return;
      const cloned = JSON.parse(JSON.stringify(preset));
      target.govUniformId = presetId;
      target.outfitKey = presetId;
      target.appearance = cloned;

      if (window.VLCharacters?.presets) {
        VLCharacters.presets[presetId] = JSON.parse(JSON.stringify(preset));
      }

      const p = this.getPlayer();
      if (target === p || Number(target.id) === Number(p?.id || 1)) {
        [window.VLCharacters?.player, window.VLCore?.player].forEach((pl) => {
          if (!pl) return;
          pl.govUniformId = presetId;
          pl.outfitKey = presetId;
          pl.appearance = JSON.parse(JSON.stringify(preset));
        });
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

    getUniformPreviewDataUrl(presetId) {
      if (this.uniformPreviewCache[presetId]) return this.uniformPreviewCache[presetId];
      const preset = GOV_UNIFORM_PRESETS[presetId];
      if (!preset) return '';

      const c = document.createElement('canvas');
      c.width = 140;
      c.height = 200;
      const ctx = c.getContext('2d');

      ctx.save();
      ctx.translate(70, 184);
      ctx.scale(2.9, 2.9);

      this.drawHighDetailGovCharacter(ctx, { dir: 'down', isMoving: false, walkPhase: 0 }, 0, 0, preset);

      ctx.restore();
      this.uniformPreviewCache[presetId] = c.toDataURL('image/png');
      return this.uniformPreviewCache[presetId];
    },
    hookVLGovFactionAndChimes() {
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
                  '<div style="font-size:14px; font-weight:900; line-height:1.1; color:#fef08a;">КРЕМЛЁВСКИЕ<br/>КУРАНТЫ</div>' +
                  '<div style="font-size:9.5px; color:#fecaca;">Запустить бой курантов на весь мир</div>' +
                  '<button type="button" class="vl-gov-btn slate" id="vl-gov-chimes-btn" style="margin-top:4px; border-color:rgba(250,204,21,0.4);">Куранты</button>';
                if (leaderBtn) sidebar.insertBefore(card, leaderBtn);
                else sidebar.appendChild(card);

                document.getElementById('vl-gov-chimes-btn').onclick = () => {
                  const p = this.getPlayer();
                  if (!this.hasGovPerm(p, 'chimes')) return this.denySystem();
                  VLGovUniformsAndEpaulettes.startGlobalChimes();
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
              const curApp = VLGovUniformsAndEpaulettes.getEntityAppearance(target);
              const cardsHtml = Object.entries(GOV_UNIFORM_PRESETS).map(([id, preset]) => {
                const imgUrl = VLGovUniformsAndEpaulettes.getUniformPreviewDataUrl(id);
                const isCur = curApp?.govStyle === preset.govStyle;
                return (
                  '<div class="vl-uni-card ' + (isCur ? 'active' : '') + '" data-pick-uni="' + id + '">' +
                    '<div class="vl-uni-preview"><img src="' + imgUrl + '" style="width:82px; height:118px; object-fit:contain;" /></div>' +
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

    hookVLCharactersLiveRendering() {
      const tryHook = () => {
        if (!window.VLCharacters) {
          setTimeout(tryHook, 50);
          return;
        }

        if (window.VLBus && !this._syncAppBound) {
          this._syncAppBound = true;
          VLBus.on('render:frame', ({ dt }) => {
            if (this.showingAnimTimer > 0) {
              this.showingAnimTimer = Math.max(0, this.showingAnimTimer - Math.min(0.1, dt || 0.016));
            }
            const p = this.getPlayer();
            if (p && p.govUniformId && GOV_UNIFORM_PRESETS[p.govUniformId]) {
              const pr = GOV_UNIFORM_PRESETS[p.govUniformId];
              if (!p.appearance || p.appearance.govStyle !== pr.govStyle) {
                p.appearance = JSON.parse(JSON.stringify(pr));
              }
            }
            if (Array.isArray(VLCharacters.npcs)) {
              VLCharacters.npcs.forEach((n) => {
                if (n && n.govUniformId && GOV_UNIFORM_PRESETS[n.govUniformId]) {
                  const pr = GOV_UNIFORM_PRESETS[n.govUniformId];
                  if (!n.appearance || n.appearance.govStyle !== pr.govStyle) {
                    n.appearance = JSON.parse(JSON.stringify(pr));
                  }
                }
              });
            }
          });
        }

        if (typeof VLCharacters.drawCharacterFigure === 'function' && !VLCharacters.drawCharacterFigure._govFigHooked) {
          const origDrawFigure = VLCharacters.drawCharacterFigure.bind(VLCharacters);
          const wrappedDrawFigure = function (ctx, state, x, y, ...rest) {
            const p = VLGovUniformsAndEpaulettes.getPlayer();
            let resolvedApp = null;

            if (state?.isPlayer && p) {
              resolvedApp = VLGovUniformsAndEpaulettes.getEntityAppearance(p);
            } else if (state?.appearance?.govStyle) {
              resolvedApp = state.appearance;
            } else if (state?.govUniformId && GOV_UNIFORM_PRESETS[state.govUniformId]) {
              resolvedApp = GOV_UNIFORM_PRESETS[state.govUniformId];
            } else if (Array.isArray(VLCharacters.npcs)) {
              const npc = VLCharacters.npcs.find((n) => n && (n === state || (Math.abs((n.x || 0) - (state?.x || -99999)) < 1.5 && Math.abs((n.y || 0) - (state?.y || -99999)) < 1.5)));
              if (npc) resolvedApp = VLGovUniformsAndEpaulettes.getEntityAppearance(npc);
            }

            if (resolvedApp && resolvedApp.govStyle) {
              const fakeEntity = {
                dir: state.dir || 'down',
                isMoving: Boolean(state.isMoving),
                walkPhase: state.walkPhase || 0,
                skinTone: state.skinTone || '#ecc2a1',
                isPlayer: Boolean(state.isPlayer),
              };
              VLGovUniformsAndEpaulettes.drawHighDetailGovCharacter(ctx, fakeEntity, x, y, resolvedApp);
              return;
            }
            origDrawFigure(ctx, state, x, y, ...rest);
          };
          wrappedDrawFigure._govFigHooked = true;
          VLCharacters.drawCharacterFigure = wrappedDrawFigure;
        }
      };
      tryHook();
    },
    // Многослойная реалистичная отрисовка всех 14 комплектов формы Правительства
    drawHighDetailGovCharacter(ctx, entity, sx, sy, app) {
      const dir = entity?.dir || 'down';
      const isMoving = Boolean(entity?.isMoving);
      const phase = entity?.walkPhase || 0;
      const swing = isMoving ? Math.sin(phase) * 4.5 : 0;
      const bob = isMoving ? Math.abs(Math.cos(phase)) * 1.3 : 0;

      const style = app.govStyle;
      const isFemale = Boolean(app.isFemale);
      const hairCol = app.hairColor || '#3b281c';
      const skin = entity?.skinTone || '#ecc2a1';
      const skinShade = '#cfa07e';

      const jacketCol = app.top?.color || '#18181b';
      const lapelCol = app.top?.lapelColor || '#09090b';
      const shirtCol = app.top?.shirtColor || '#f8fafc';
      const tieCol = app.top?.tieColor && app.top.tieColor !== 'none' ? app.top.tieColor : null;
      const sleeveCol = app.top?.sleeveColor || jacketCol;
      const pantsCol = app.legs?.color || '#18181b';
      const shoeCol = app.feet?.color || '#090d16';

      const isSkirt = style === 'f_white_skirt' || style === 'f_dark_skirt_pin' || style === 'f_blue_pilotka';
      const isFsoMale = style === 'm_fso_tactical';
      const isFsoFemale = style === 'f_fso_tactical';
      const isBlueUniform = style === 'm_blue_parade' || style === 'f_blue_pilotka';

      ctx.save();
      ctx.translate(sx, sy);

      // 1. Задний слой женских длинных волос
      if (isFemale && dir !== 'up' && !isFsoFemale) {
        ctx.fillStyle = hairCol;
        if (dir === 'down') {
          ctx.beginPath();
          ctx.roundRect(-8.8, -45 - bob, 17.6, 23, 6);
          ctx.fill();
          ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
          ctx.fillRect(-7.5, -34 - bob, 15, 11);
        } else {
          const s = dir === 'right' ? 1 : -1;
          ctx.beginPath();
          ctx.roundRect(-s * 7.8 - 3.5, -45 - bob, 8.5, 22, 4);
          ctx.fill();
        }
      }

      // 2. Ноги / Брюки / Обувь со светотенью
      if (dir === 'down' || dir === 'up') {
        const legW = isFemale ? 4.3 : 5.2;
        [-3.4, 3.4].forEach((lx, idx) => {
          const lOff = idx === 0 ? swing * 0.45 : -swing * 0.45;
          const footY = -1 + lOff * 0.35;

          if (isSkirt) {
            ctx.fillStyle = '#dfb598';
            ctx.fillRect(lx - legW * 0.42, -13 - bob, legW * 0.84, 11);
            ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
            ctx.fillRect(lx + legW * 0.15, -13 - bob, legW * 0.25, 11);
          } else {
            ctx.fillStyle = pantsCol;
            ctx.beginPath();
            ctx.roundRect(lx - legW * 0.5, -19 - bob, legW, 17, 1.5);
            ctx.fill();

            ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
            ctx.fillRect(lx + (idx === 0 ? legW * 0.2 : -legW * 0.45), -19 - bob, legW * 0.28, 17);

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(lx, -18 - bob);
            ctx.lineTo(lx, -3 - bob);
            ctx.stroke();

            if (style === 'm_blue_parade') {
              ctx.fillStyle = '#38bdf8';
              ctx.fillRect(idx === 0 ? lx - legW * 0.5 : lx + legW * 0.5 - 1, -19 - bob, 1, 17);
            }
          }

          ctx.fillStyle = shoeCol;
          ctx.beginPath();
          ctx.roundRect(lx - legW * 0.52, footY - 3.2, legW * 1.04, 3.6, 1.4);
          ctx.fill();
          if (dir === 'down') {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.26)';
            ctx.fillRect(lx - legW * 0.3, footY - 2.6, legW * 0.6, 1);
          }
        });
      } else {
        const s = dir === 'right' ? 1 : -1;
        [-1, 1].forEach((legSign, idx) => {
          const stepX = s * legSign * swing * 0.9;
          ctx.save();
          ctx.translate(stepX, 0);
          if (idx === 0) ctx.filter = 'brightness(0.78)';

          if (isSkirt) {
            ctx.fillStyle = '#dfb598';
            ctx.fillRect(-2.1, -13 - bob, 4.2, 11);
          } else {
            ctx.fillStyle = pantsCol;
            ctx.beginPath();
            ctx.roundRect(-2.8, -19 - bob, 5.6, 17, 1.8);
            ctx.fill();
          }

          ctx.fillStyle = shoeCol;
          ctx.beginPath();
          ctx.roundRect(-2.8 + (s > 0 ? 0 : -1.5), -3.2, 7.1, 3.4, 1.5);
          ctx.fill();
          ctx.restore();
        });
      }

      if (isSkirt) {
        ctx.fillStyle = pantsCol;
        if (dir === 'down' || dir === 'up') {
          ctx.beginPath();
          ctx.moveTo(-6.8, -20 - bob);
          ctx.lineTo(6.8, -20 - bob);
          ctx.lineTo(6.1, -10.5 - bob);
          ctx.lineTo(-6.1, -10.5 - bob);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
          ctx.fillRect(3.2, -20 - bob, 2.9, 9.5);
          ctx.fillRect(-6.1, -11.5 - bob, 12.2, 1.2);
        } else {
          ctx.beginPath();
          ctx.roundRect(-4.3, -20 - bob, 8.6, 9.5, 1.8);
          ctx.fill();
        }
      }

      // 3. Задняя рука в профиль
      if (dir === 'left' || dir === 'right') {
        const s = dir === 'right' ? 1 : -1;
        ctx.save();
        ctx.translate(-s * swing * 0.65, -31 - bob);
        ctx.fillStyle = sleeveCol;
        ctx.filter = 'brightness(0.76)';
        ctx.beginPath();
        ctx.roundRect(-2.2, 0, 4.4, 13, 2);
        ctx.fill();
        ctx.restore();
      }

      // 4. Многослойный торс
      const torsoW = isFemale ? 13.6 : 15.6;
      const torsoH = isFemale ? 15.5 : 16.5;
      const torsoTop = -34.5 - bob;

      if (dir === 'down' || dir === 'up') {
        const bodyGrad = ctx.createLinearGradient(-torsoW * 0.5, torsoTop, torsoW * 0.5, torsoTop);
        bodyGrad.addColorStop(0, jacketCol);
        bodyGrad.addColorStop(0.5, jacketCol);
        bodyGrad.addColorStop(1, lapelCol);
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.roundRect(-torsoW * 0.5, torsoTop, torsoW, torsoH, [3.5, 3.5, 1.5, 1.5]);
        ctx.fill();

        if (style === 'm_black_pinstripe' || style === 'm_blue_stripe') {
          ctx.strokeStyle = style === 'm_blue_stripe' ? 'rgba(147, 197, 253, 0.36)' : 'rgba(255, 255, 255, 0.14)';
          ctx.lineWidth = 0.7;
          for (let px = -5.5; px <= 5.5; px += 2.75) {
            ctx.beginPath();
            ctx.moveTo(px, torsoTop + 1);
            ctx.lineTo(px, torsoTop + torsoH - 1);
            ctx.stroke();
          }
        }

        if (dir === 'down') {
          if (isFsoMale || isFsoFemale) {
            ctx.fillStyle = '#090a0e';
            ctx.fillRect(-torsoW * 0.5, torsoTop + torsoH - 2.6, torsoW, 2.8);
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(-1.6, torsoTop + torsoH - 2.4, 3.2, 2.4);

            if (isFsoFemale) {
              ctx.fillStyle = '#1d212b';
              ctx.beginPath();
              ctx.roundRect(-5.6, torsoTop + 1.5, 11.2, 11.5, 2);
              ctx.fill();

              [-3.6, 0, 3.6].forEach((px) => {
                ctx.fillStyle = '#111318';
                ctx.fillRect(px - 1.4, torsoTop + 6.5, 2.8, 5.5);
                ctx.strokeStyle = '#334155';
                ctx.lineWidth = 0.6;
                ctx.strokeRect(px - 1.4, torsoTop + 6.5, 2.8, 5.5);
              });

              ctx.fillStyle = '#ffffff'; ctx.fillRect(-2, torsoTop + 2.6, 4, 0.8);
              ctx.fillStyle = '#2563eb'; ctx.fillRect(-2, torsoTop + 3.4, 4, 0.8);
              ctx.fillStyle = '#dc2626'; ctx.fillRect(-2, torsoTop + 4.2, 4, 0.8);
            } else {
              ctx.strokeStyle = '#272b36';
              ctx.lineWidth = 0.8;
              ctx.strokeRect(-5.8, torsoTop + 3.2, 4.2, 4.5);
              ctx.strokeRect(1.6, torsoTop + 3.2, 4.2, 4.5);
              ctx.fillStyle = '#eab308';
              ctx.fillRect(1.8, torsoTop + 1.6, 3.8, 1.3);
            }
          } else if (isBlueUniform) {
            ctx.fillStyle = shirtCol;
            ctx.beginPath();
            ctx.moveTo(-2.8, torsoTop);
            ctx.lineTo(0, torsoTop + 6.2);
            ctx.lineTo(2.8, torsoTop);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.moveTo(-0.8, torsoTop + 1);
            ctx.lineTo(0.8, torsoTop + 1);
            ctx.lineTo(1.1, torsoTop + 5.8);
            ctx.lineTo(0, torsoTop + 6.6);
            ctx.lineTo(-1.1, torsoTop + 5.8);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#facc15';
            ctx.fillRect(-5.6, torsoTop + 1.2, 2.4, 1.3);
            ctx.fillRect(3.2, torsoTop + 1.2, 2.4, 1.3);

            [torsoTop + 8, torsoTop + 11, torsoTop + 14].forEach((by) => {
              ctx.fillStyle = '#facc15';
              ctx.beginPath();
              ctx.arc(0, by, 0.9, 0, Math.PI * 2);
              ctx.fill();
            });
          } else if (style === 'f_white_skirt') {
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(0, torsoTop + 1);
            ctx.lineTo(0, torsoTop + torsoH);
            ctx.stroke();
            [torsoTop + 4, torsoTop + 8, torsoTop + 12].forEach((by) => {
              ctx.fillStyle = '#94a3b8';
              ctx.beginPath();
              ctx.arc(0, by, 0.65, 0, Math.PI * 2);
              ctx.fill();
            });
          } else {
            const vDepth = style === 'm_navy_open' ? 12.5 : 9.5;
            ctx.fillStyle = shirtCol;
            ctx.beginPath();
            ctx.moveTo(-3.4, torsoTop);
            ctx.lineTo(0, torsoTop + vDepth);
            ctx.lineTo(3.4, torsoTop);
            ctx.closePath();
            ctx.fill();

            if (style === 'm_grey_pullover') {
              ctx.fillStyle = '#18181b';
              ctx.beginPath();
              ctx.moveTo(-3.2, torsoTop + 2.2);
              ctx.lineTo(0, torsoTop + 6.5);
              ctx.lineTo(3.2, torsoTop + 2.2);
              ctx.lineTo(3.2, torsoTop + torsoH);
              ctx.lineTo(-3.2, torsoTop + torsoH);
              ctx.closePath();
              ctx.fill();
            }

            if (tieCol) {
              ctx.fillStyle = tieCol;
              ctx.beginPath();
              ctx.moveTo(-1.1, torsoTop + 1.2);
              ctx.lineTo(1.1, torsoTop + 1.2);
              ctx.lineTo(1.5, torsoTop + 8.5);
              ctx.lineTo(0, torsoTop + 10.5);
              ctx.lineTo(-1.5, torsoTop + 8.5);
              ctx.closePath();
              ctx.fill();

              if (style === 'm_black_redtie') {
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
                ctx.lineWidth = 0.6;
                ctx.beginPath();
                ctx.moveTo(-1, torsoTop + 3.5); ctx.lineTo(1, torsoTop + 4.8);
                ctx.moveTo(-1, torsoTop + 6.2); ctx.lineTo(1, torsoTop + 7.5);
                ctx.stroke();
              }
            }

            ctx.strokeStyle = lapelCol;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-3.8, torsoTop + 0.5);
            ctx.lineTo(-0.4, torsoTop + vDepth);
            ctx.moveTo(3.8, torsoTop + 0.5);
            ctx.lineTo(0.4, torsoTop + vDepth);
            ctx.stroke();

            if (style === 'm_black_pinstripe') {
              ctx.fillStyle = '#f8fafc';
              ctx.fillRect(3.2, torsoTop + 3.4, 3.1, 1.3);
            } else if (style === 'f_dark_skirt_pin') {
              ctx.fillStyle = '#ffffff'; ctx.fillRect(3.3, torsoTop + 3.2, 2.2, 0.7);
              ctx.fillStyle = '#2563eb'; ctx.fillRect(3.3, torsoTop + 3.9, 2.2, 0.7);
              ctx.fillStyle = '#dc2626'; ctx.fillRect(3.3, torsoTop + 4.6, 2.2, 0.7);
            }

            ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
            ctx.beginPath();
            ctx.arc(0, torsoTop + vDepth + 2.2, 0.7, 0, Math.PI * 2);
            ctx.arc(0, torsoTop + vDepth + 5.0, 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.34)';
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(0, torsoTop + 1);
          ctx.lineTo(0, torsoTop + torsoH);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = jacketCol;
        ctx.beginPath();
        ctx.roundRect(-4.4, torsoTop, 8.8, torsoH, 3);
        ctx.fill();
      }

      // 5. Руки с манжетами + поднятая правая рука с удостоверением
      const isShowingDoc = Boolean(entity?.isPlayer && this.showingAnimTimer > 0);
      const armW = isFemale ? 3.5 : 4.2;

      if (dir === 'down' || dir === 'up') {
        [-torsoW * 0.5 - armW * 0.42, torsoW * 0.5 + armW * 0.42].forEach((ax, idx) => {
          if (idx === 1 && isShowingDoc) return;
          const armSwing = idx === 0 ? -swing * 0.4 : swing * 0.4;
          ctx.fillStyle = sleeveCol;
          ctx.beginPath();
          ctx.roundRect(ax - armW * 0.5, torsoTop + 0.5 + armSwing * 0.25, armW, 13.5, 2);
          ctx.fill();

          if (!isFsoMale && !isFsoFemale && !isBlueUniform && style !== 'f_white_skirt') {
            ctx.fillStyle = shirtCol;
            ctx.fillRect(ax - armW * 0.45, torsoTop + 13.2 + armSwing * 0.25, armW * 0.9, 1.1);
          }

          ctx.fillStyle = (isFsoMale || isFsoFemale) ? '#090a0d' : skin;
          ctx.beginPath();
          ctx.arc(ax, torsoTop + 15.2 + armSwing * 0.25, armW * 0.46, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (!isShowingDoc) {
        const s = dir === 'right' ? 1 : -1;
        ctx.save();
        ctx.translate(s * swing * 0.65, torsoTop + 1.2);
        ctx.fillStyle = sleeveCol;
        ctx.beginPath();
        ctx.roundRect(-2.3, 0, 4.6, 13.5, 2.2);
        ctx.fill();
        ctx.fillStyle = (isFsoMale || isFsoFemale) ? '#090a0d' : skin;
        ctx.beginPath();
        ctx.arc(0, 14.5, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. Голова, лицо, головные уборы и женские волосы
      const headY = -41 - bob;
      ctx.fillStyle = skinShade;
      ctx.fillRect(-2.2, -36.5 - bob, 4.4, 2.8);

      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, headY, 5.8, 0, Math.PI * 2);
      ctx.fill();

      if (isFsoMale) {
        ctx.fillStyle = '#090a0d';
        ctx.beginPath();
        ctx.arc(0, headY, 6.1, 0, Math.PI * 2);
        ctx.fill();

        if (dir === 'down') {
          ctx.fillStyle = skin;
          ctx.fillRect(-3.8, headY - 1.6, 7.6, 2.2);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-2.5, headY - 1.1, 1.2, 1.2);
          ctx.fillRect(1.3, headY - 1.1, 1.2, 1.2);
        } else if (dir === 'left' || dir === 'right') {
          const s = dir === 'right' ? 1 : -1;
          ctx.fillStyle = skin;
          ctx.fillRect(s * 1.2, headY - 1.6, s * 3.8, 2.1);
        }

        ctx.fillStyle = '#111318';
        ctx.beginPath();
        ctx.arc(0, headY - 1.5, 6.2, Math.PI, 0);
        ctx.fill();
        if (dir === 'down') {
          ctx.fillStyle = '#050608';
          ctx.beginPath();
          ctx.ellipse(0, headY - 2.2, 6.4, 1.8, 0, 0, Math.PI);
          ctx.fill();
        } else if (dir === 'left' || dir === 'right') {
          const s = dir === 'right' ? 1 : -1;
          ctx.fillStyle = '#050608';
          ctx.fillRect(s > 0 ? 1 : -9.5, headY - 3.2, 8.5, 1.7);
        }
      } else if (isFsoFemale) {
        if (dir !== 'up') {
          ctx.fillStyle = hairCol;
          ctx.fillRect(-5.8, headY - 1, 2.2, 8);
          ctx.fillRect(3.6, headY - 1, 2.2, 8);
        }
        ctx.fillStyle = '#0b0d12';
        ctx.beginPath();
        ctx.arc(0, headY - 1, 6.8, Math.PI * 0.92, Math.PI * 0.08);
        ctx.fill();

        if (dir === 'down') {
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.roundRect(-4.8, headY - 4.8, 9.6, 3.0, 1);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#1e293b';
          ctx.fillRect(-2.6, headY - 0.8, 1.2, 1.3);
          ctx.fillRect(1.4, headY - 0.8, 1.2, 1.3);
        }
      } else {
        if (isFemale) {
          if (dir === 'up') {
            ctx.fillStyle = hairCol;
            ctx.beginPath();
            ctx.arc(0, headY, 6.8, 0, Math.PI * 2);
            ctx.roundRect(-7.4, headY - 1, 14.8, 19, 5);
            ctx.fill();
          } else if (dir === 'down') {
            ctx.fillStyle = hairCol;
            ctx.beginPath();
            ctx.arc(0, headY - 0.8, 6.3, Math.PI * 0.95, Math.PI * 0.05);
            ctx.fill();
            ctx.fillRect(-6.4, headY - 1.5, 2.0, 11);
            ctx.fillRect(4.4, headY - 1.5, 2.0, 11);
          } else {
            const s = dir === 'right' ? 1 : -1;
            ctx.fillStyle = hairCol;
            ctx.beginPath();
            ctx.arc(0, headY - 0.8, 6.3, Math.PI, 0);
            ctx.roundRect(-s * 4.8 - 3, headY - 3, 6.5, 18, 3);
            ctx.fill();
          }
        } else {
          ctx.fillStyle = '#271c15';
          if (dir === 'up') {
            ctx.beginPath();
            ctx.arc(0, headY, 6.0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, headY - 1.2, 6.0, Math.PI * 0.95, Math.PI * 0.05);
            ctx.fill();
          }
        }

        if (dir === 'down') {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(-2.6, headY - 0.8, 1.2, 1.3);
          ctx.fillRect(1.4, headY - 0.8, 1.2, 1.3);

          if (style === 'f_black_glasses') {
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 0.8;
            ctx.strokeRect(-4.2, headY - 1.7, 3.3, 2.2);
            ctx.strokeRect(0.9, headY - 1.7, 3.3, 2.2);
            ctx.beginPath();
            ctx.moveTo(-0.9, headY - 0.6);
            ctx.lineTo(0.9, headY - 0.6);
            ctx.stroke();
          }
        } else if (dir === 'left' || dir === 'right') {
          const s = dir === 'right' ? 1 : -1;
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(s * 2.8, headY - 0.8, 1.2, 1.3);
        }

        if (style === 'm_blue_parade') {
          ctx.fillStyle = '#174978';
          ctx.beginPath();
          ctx.ellipse(0, headY - 5.5, 8.2, 2.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-6.2, headY - 4.8, 12.4, 2.2);
          if (dir === 'down') {
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(0, headY - 4.0, 1.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#05070c';
            ctx.beginPath();
            ctx.ellipse(0, headY - 2.6, 6.4, 1.6, 0, 0, Math.PI);
            ctx.fill();
          }
        } else if (style === 'f_blue_pilotka') {
          ctx.fillStyle = '#174978';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(-5.8, headY - 3.6);
          ctx.lineTo(0, headY - 8.6);
          ctx.lineTo(5.8, headY - 3.6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          if (dir === 'down') {
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(0, headY - 5.6, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 7. Анимация «Показ документов»
      if (isShowingDoc) {
        const handX = dir === 'left' ? -13.5 : 13.5;
        const handY = -43 - bob;
        ctx.strokeStyle = sleeveCol;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(dir === 'left' ? -6 : 6, -32 - bob);
        ctx.lineTo(handX, handY);
        ctx.stroke();

        ctx.fillStyle = (isFsoMale || isFsoFemale) ? '#090a0d' : skin;
        ctx.beginPath();
        ctx.arc(handX, handY, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(handX - 6, handY - 6.5, 12, 8);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(handX - 5, handY - 5.5, 4.5, 6);
        ctx.fillRect(handX + 0.5, handY - 5.5, 4.5, 6);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(handX + 1, handY - 4.5, 3.5, 1.2);
      }

      ctx.restore();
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

      const chimesOv = document.createElement('div');
      chimesOv.className = 'vl-chimes-overlay';
      chimesOv.id = 'vl-chimes-overlay';
      chimesOv.innerHTML =
        '<canvas class="vl-chimes-canvas" id="vl-chimes-canvas"></canvas>' +
        '<div class="vl-chimes-strike-badge" id="vl-chimes-badge">СПАССКАЯ БАШНЯ • МОСКОВСКИЙ КРЕМЛЬ</div>' +
        '<button type="button" class="vl-chimes-close-btn" id="vl-chimes-close">Закрыть [ESC]</button>';
      document.body.appendChild(chimesOv);
      document.getElementById('vl-chimes-close').onclick = () => this.stopGlobalChimes();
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
      const app = this.getEntityAppearance(entity);
      const isFem = Boolean(app?.isFemale);
      const hair = app?.hairColor || '#2c1e16';
      const jacket = app?.top?.color || '#18181b';
      const shirt = app?.top?.shirtColor || '#f8fafc';
      const tie = app?.top?.tieColor && app.top.tieColor !== 'none' ? app.top.tieColor : null;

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
          (isFem ? '<path d="M24 36 C20 68, 22 96, 26 112 L70 112 C74 96, 76 68, 72 36 Z" fill="' + hair + '"/>' : '') +
          '<path d="M10 124 C12 94, 26 86, 48 86 C70 86, 84 94, 86 124 Z" fill="' + jacket + '"/>' +
          '<polygon points="36,86 48,116 60,86" fill="' + shirt + '"/>' +
          '<polygon points="34,86 44,114 39,116 29,90" fill="#090d16" opacity="0.45"/>' +
          '<polygon points="62,86 52,114 57,116 67,90" fill="#090d16" opacity="0.45"/>' +
          (tie ? '<polygon points="45.5,89 50.5,89 52,114 48,119 44,114" fill="' + tie + '"/>' : '') +
          '<rect x="41" y="70" width="14" height="18" rx="4" fill="#d4a482"/>' +
          '<path d="M32 46 C32 28, 64 28, 64 46 C64 62, 57 74, 48 74 C39 74, 32 62, 32 46 Z" fill="url(#faceShade)"/>' +
          '<path d="M32 44 C32 26, 64 26, 64 44 C61 34, 35 34, 32 44 Z" fill="' + hair + '"/>' +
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

      if (ent === this.getPlayer()) {
        this.triggerShowAnimation();
      }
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

    triggerShowAnimation() {
      this.showingAnimTimer = 3.2;
    },

    startGlobalChimes() {
      if (window.VLGovFaction?.isOpen) VLGovFaction.close();
      if (window.VLChat?.isOpen) VLChat.close();
      if (window.VLRadial?.isOpen) VLRadial.close();
      this.closeGovBadge();
      document.getElementById('vl-ep-inspect-overlay')?.classList.remove('open');

      const p = this.getPlayer();
      const pName = this.getEntityName(p);
      if (window.VLChat) {
        VLChat.addMessage('[Государственное вещание] ' + pName + ' запустил бой Кремлёвских курантов по всей области!', '#FACC15');
      }

      const ov = document.getElementById('vl-chimes-overlay');
      const canvas = document.getElementById('vl-chimes-canvas');
      if (!ov || !canvas) return;

      ov.classList.add('open');
      this.chimesOpen = true;
      this.chimesStartTs = performance.now();
      this.chimesAudioStarted = false;

      if (this.chimesAudio) {
        this.chimesAudio.pause();
        this.chimesAudio.currentTime = 0;
      }
      this.chimesAudio = new Audio('sounds/kuranti.mp3');
      this.chimesAudio.volume = 0.9;
      this.chimesAudio.onended = () => {
        if (this.chimesOpen) this.stopGlobalChimes();
      };

      const flakes = Array.from({ length: 160 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 1.2 + Math.random() * 2.8,
        vy: 0.04 + Math.random() * 0.08,
        vx: -0.015 + Math.random() * 0.03,
        phase: Math.random() * Math.PI * 2,
      }));

      const renderFrame = (now) => {
        if (!this.chimesOpen) return;
        const W = (canvas.width = window.innerWidth);
        const H = (canvas.height = window.innerHeight);
        const ctx = canvas.getContext('2d');
        const elapsed = (now - this.chimesStartTs) / 1000;

        const tickElapsed = Math.max(0, elapsed - 2.0);
        if (elapsed >= 2.0 && !this.chimesAudioStarted) {
          this.chimesAudioStarted = true;
          this.chimesAudio.play().catch(() => {});
        }

        const badge = document.getElementById('vl-chimes-badge');
        if (badge) {
          if (elapsed < 2.0) {
            badge.textContent = 'СПАССКАЯ БАШНЯ • МОСКОВСКИЙ КРЕМЛЬ';
          } else {
            const sec = Math.floor(tickElapsed);
            const mm = String(Math.floor(sec / 60)).padStart(2, '0');
            const ss = String(sec % 60).padStart(2, '0');
            badge.textContent = 'БОЙ КРЕМЛЁВСКИХ КУРАНТОВ • 00:' + mm + ':' + ss;
          }
        }

        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#040a1a');
        sky.addColorStop(0.55, '#0b1938');
        sky.addColorStop(1, '#13264d');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        const cx = W * 0.52;
        const cy = H * 0.50;
        const dialR = Math.min(W, H) * 0.255;
        const towerW = dialR * 2.55;

        const brickGrad = ctx.createLinearGradient(cx - towerW * 0.5, 0, cx + towerW * 0.5, 0);
        brickGrad.addColorStop(0, '#45120e');
        brickGrad.addColorStop(0.25, '#7c241b');
        brickGrad.addColorStop(0.5, '#962c22');
        brickGrad.addColorStop(0.75, '#752119');
        brickGrad.addColorStop(1, '#3b0e0b');
        ctx.fillStyle = brickGrad;
        ctx.fillRect(cx - towerW * 0.5, 0, towerW, H);

        ctx.strokeStyle = 'rgba(20, 6, 4, 0.28)';
        ctx.lineWidth = 1;
        for (let by = 12; by < H; by += 14) {
          ctx.beginPath();
          ctx.moveTo(cx - towerW * 0.5, by);
          ctx.lineTo(cx + towerW * 0.5, by);
          ctx.stroke();
        }

        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(cx - towerW * 0.54, cy + dialR * 1.12, towerW * 1.08, 16);
        ctx.fillRect(cx - towerW * 0.54, cy - dialR * 1.24, towerW * 1.08, 14);

        [-towerW * 0.54, towerW * 0.54].forEach((tx) => {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(cx + tx - 14, cy - dialR * 1.1, 28, dialR * 2.25);
          ctx.fillStyle = '#1e3a3a';
          ctx.beginPath();
          ctx.moveTo(cx + tx - 16, cy - dialR * 1.1);
          ctx.lineTo(cx + tx, cy - dialR * 1.55);
          ctx.lineTo(cx + tx + 16, cy - dialR * 1.1);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(cx + tx, cy - dialR * 1.58, 4.5, 0, Math.PI * 2);
          ctx.fill();
        });

        const rimGrad = ctx.createRadialGradient(cx, cy, dialR * 0.88, cx, cy, dialR * 1.12);
        rimGrad.addColorStop(0, '#92400e');
        rimGrad.addColorStop(0.35, '#fef08a');
        rimGrad.addColorStop(0.65, '#eab308');
        rimGrad.addColorStop(1, '#713f12');
        ctx.fillStyle = rimGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, dialR * 1.1, 0, Math.PI * 2);
        ctx.fill();

        const faceGrad = ctx.createRadialGradient(cx - dialR * 0.2, cy - dialR * 0.2, dialR * 0.1, cx, cy, dialR);
        faceGrad.addColorStop(0, '#1e1b18');
        faceGrad.addColorStop(0.75, '#0d0c0b');
        faceGrad.addColorStop(1, '#050505');
        ctx.fillStyle = faceGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, dialR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, dialR * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        for (let m = 0; m < 60; m++) {
          const ang = (m * Math.PI) / 30 - Math.PI / 2;
          const isHour = m % 5 === 0;
          const r1 = dialR * (isHour ? 0.88 : 0.91);
          const r2 = dialR * 0.94;
          ctx.strokeStyle = isHour ? '#fef08a' : 'rgba(250, 204, 21, 0.55)';
          ctx.lineWidth = isHour ? 2.6 : 1.1;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.stroke();
        }

        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold ' + Math.round(dialR * 0.17) + 'px "Times New Roman", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        numerals.forEach((num, idx) => {
          const ang = (idx * Math.PI) / 6 - Math.PI / 2;
          const nr = dialR * 0.74;
          ctx.save();
          ctx.translate(cx + Math.cos(ang) * nr, cy + Math.sin(ang) * nr);
          ctx.rotate(ang + Math.PI / 2);
          ctx.fillText(num, 0, 0);
          ctx.restore();
        });

        const wholeSec = Math.floor(tickElapsed);
        const subSec = tickElapsed - wholeSec;
        const tickPulse = Math.min(1, subSec * 7);
        const smoothSec = wholeSec + (1 - Math.pow(1 - tickPulse, 3));

        const secAngle = (smoothSec / 60) * Math.PI * 2 - Math.PI / 2;
        const minAngle = (tickElapsed / 3600) * Math.PI * 2 - Math.PI / 2;
        const hourAngle = (tickElapsed / 43200) * Math.PI * 2 - Math.PI / 2;

        const drawHand = (angle, len, width, color) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);
          ctx.shadowColor = 'rgba(0,0,0,0.65)';
          ctx.shadowBlur = 8;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(-len * 0.14, -width * 0.5);
          ctx.lineTo(len, -width * 0.18);
          ctx.lineTo(len + 8, 0);
          ctx.lineTo(len, width * 0.18);
          ctx.lineTo(-len * 0.14, width * 0.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        };

        drawHand(hourAngle, dialR * 0.56, 11, '#eab308');
        drawHand(minAngle, dialR * 0.80, 7.5, '#fef08a');
        drawHand(secAngle, dialR * 0.86, 3.2, '#fde047');

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#713f12';
        ctx.lineWidth = 2;
        ctx.stroke();

        const bokehLights = [
          { x: W * 0.08, y: H * 0.25, r: 26, c: 'rgba(254, 240, 138, 0.32)' },
          { x: W * 0.13, y: H * 0.44, r: 34, c: 'rgba(250, 204, 21, 0.28)' },
          { x: W * 0.07, y: H * 0.62, r: 28, c: 'rgba(253, 224, 71, 0.34)' },
          { x: W * 0.16, y: H * 0.78, r: 38, c: 'rgba(254, 240, 138, 0.25)' },
          { x: W * 0.11, y: H * 0.88, r: 30, c: 'rgba(250, 204, 21, 0.30)' },
        ];
        bokehLights.forEach((b, idx) => {
          const pulse = 0.85 + 0.15 * Math.sin(elapsed * 2.5 + idx);
          const g = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r * pulse);
          g.addColorStop(0, b.c);
          g.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * pulse, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        flakes.forEach((f) => {
          f.y += f.vy * 0.016;
          f.x += (f.vx + Math.sin(elapsed + f.phase) * 0.012) * 0.016;
          if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
          if (f.x < 0) f.x += 1;
          if (f.x > 1) f.x -= 1;
          ctx.beginPath();
          ctx.arc(f.x * W, f.y * H, f.r, 0, Math.PI * 2);
          ctx.fill();
        });

        this.chimesRaf = requestAnimationFrame(renderFrame);
      };

      this.chimesRaf = requestAnimationFrame(renderFrame);
    },

    stopGlobalChimes() {
      this.chimesOpen = false;
      if (this.chimesRaf) {
        cancelAnimationFrame(this.chimesRaf);
        this.chimesRaf = null;
      }
      if (this.chimesAudio) {
        this.chimesAudio.pause();
        this.chimesAudio.currentTime = 0;
      }
      document.getElementById('vl-chimes-overlay')?.classList.remove('open');
    },

    hookRadialAndDocuments() {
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

        if (window.VLRadial && typeof VLRadial.getPersonInteractMenu === 'function' && !VLRadial.getPersonInteractMenu._personGovHooked) {
          const origPersonMenu = VLRadial.getPersonInteractMenu.bind(VLRadial);
          VLRadial.getPersonInteractMenu = function (target) {
            const menu = origPersonMenu(target);
            const p = VLGovUniformsAndEpaulettes.getPlayer();
            if (menu && Array.isArray(menu.items)) {
              const pName = VLGovUniformsAndEpaulettes.getEntityName(p);
              const tName = VLGovUniformsAndEpaulettes.getEntityName(target);

              menu.items.push({
                id: 'person_inspect_epaulettes',
                label: 'Посмотреть погоны',
                color: '#EAB308',
                icon: 'epaulettes',
                action: () => {
                  VLGovUniformsAndEpaulettes.openInspectEpaulettesModal(target);
                  this.clearTargetHighlight();
                },
              });

              menu.items.push({
                id: 'person_inspect_badge',
                label: 'Посмотреть удостоверение',
                color: '#3B82F6',
                icon: 'badge_id',
                action: () => {
                  VLGovUniformsAndEpaulettes.openGovBadge(target);
                  this.clearTargetHighlight();
                },
              });

              if (p && p.factionId === 'gov') {
                menu.items.push({
                  id: 'person_show_docs_anim',
                  label: 'Показать документы',
                  color: '#4F46E5',
                  icon: 'badge_id',
                  action: () => {
                    VLGovUniformsAndEpaulettes.triggerShowAnimation();
                    if (window.VLChat) {
                      VLChat.addMessage('* ' + pName + ' достал из кармана и показал служебное удостоверение ' + tName + '.', '#E09EFF');
                    }
                    this.clearTargetHighlight();
                  },
                });
              }
            }
            return menu;
          };
          VLRadial.getPersonInteractMenu._personGovHooked = true;
        } else if (!window.VLRadial) {
          setTimeout(setup, 60);
        }
      };
      setup();
    },

    bindEvents() {
      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape') {
          if (this.chimesOpen) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.stopGlobalChimes();
            return;
          }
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
