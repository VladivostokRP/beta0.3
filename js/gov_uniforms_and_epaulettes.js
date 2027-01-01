(function () {
  'use strict';

  function injectGovBadgeStyles() {
    if (document.getElementById('vl-gov-badge-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-gov-badge-styles';
    style.textContent = `
      .vl-gov-id-overlay {
        position: absolute;
        inset: 0;
        background: rgba(5, 8, 16, 0.72);
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 62;
        pointer-events: auto;
        perspective: 1100px;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-gov-id-overlay.open { display: flex; }

      .vl-gov-id-card {
        position: relative;
        width: min(510px, 92vw);
        height: 310px;
        background: linear-gradient(135deg, #f8fafc 0%, #ede9fe 52%, #e2e8f0 100%);
        border: 5px solid rgba(15, 23, 42, 0.55);
        border-radius: 12px;
        box-shadow: 0 28px 65px rgba(0, 0, 0, 0.88), inset 0 0 0 1.5px rgba(255, 255, 255, 0.9);
        padding: 20px 24px;
        color: #1e293b;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
        transform-origin: center center;
        transform: rotateY(-88deg) scale(0.84);
        opacity: 0;
        transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
      }
      .vl-gov-id-overlay.open .vl-gov-id-card.revealed {
        transform: rotateY(0deg) scale(1);
        opacity: 1;
      }
      .vl-gov-id-overlay.open .vl-gov-id-card.closing {
        transform: rotateY(88deg) scale(0.84);
        opacity: 0;
      }

      .vl-gov-id-head {
        font-size: 16px;
        font-weight: 900;
        letter-spacing: 0.7px;
        color: #0f172a;
        text-transform: uppercase;
        z-index: 2;
      }

      .vl-gov-id-grid {
        display: grid;
        grid-template-columns: 122px 1fr;
        gap: 18px;
        align-items: center;
        z-index: 2;
      }

      .vl-gov-id-photo {
        width: 122px;
        height: 156px;
        border-radius: 8px;
        background: linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%);
        border: 2px solid #ffffff;
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.18);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .vl-gov-id-rows {
        display: flex;
        flex-direction: column;
        gap: 7px;
        font-size: 12px;
      }

      .vl-gov-id-row {
        display: grid;
        grid-template-columns: 138px 1fr;
        gap: 8px;
        align-items: baseline;
      }
      .vl-gov-id-lbl {
        color: #64748b;
        font-weight: 700;
        font-size: 11px;
      }
      .vl-gov-id-val {
        color: #0f172a;
        font-weight: 900;
        font-size: 12.5px;
      }

      .vl-gov-id-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        z-index: 2;
      }
    `;
    document.head.appendChild(style);
  }

  // 14 комплектов формы Правительства (8 мужских + 6 женских с реалистичными волосами)
  const GOV_UNIFORM_PRESETS = {
    gov_m_grey_pullover: {
      name: '[М] Серый костюм с чёрным пуловером',
      govStyle: 'm_grey_pullover',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#8c857e', lapelColor: '#756f68', shirtColor: '#dbeafe', tieColor: '#18181b', sleeveColor: '#8c857e' },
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

    // Женские комплекты с длинными волосами (за головой спереди, закрывают затылок со спины)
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

  // Все 10 погон юстиции / государственной службы 1-в-1 по картинке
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
    activeBadgeViewer: null,
    showingAnimEntities: new Map(), // entity -> timer

    init() {
      injectGovBadgeStyles();
      this.createBadgeModalDOM();
      this.registerAllPresets();
      this.hookCharacterRenderer();
      this.hookDocumentsAndRadial();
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
      if (!ent) return GOV_UNIFORM_PRESETS.gov_m_black_redtie;
      if (ent === this.getPlayer() && window.VLOutfits) {
        return VLOutfits.resolvePlayerAppearance(ent);
      }
      return ent.appearance || GOV_UNIFORM_PRESETS.gov_m_black_redtie;
    },

    // Подключаем все 14 комплектов формы и 10 погон в VLOutfits и планшет Правительства (VLGovFaction)
    registerAllPresets() {
      const attach = () => {
        if (window.VLOutfits && VLOutfits.presets) {
          Object.entries(GOV_UNIFORM_PRESETS).forEach(([id, preset]) => {
            VLOutfits.presets[id] = JSON.parse(JSON.stringify(preset));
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

          if (!VLGovFaction.openEpaulettesPickerModal._epFullHook) {
            VLGovFaction.openEpaulettesPickerModal = function (target) {
              const tName = VLGovUniformsAndEpaulettes.getEntityName(target);
              this.openSubModal(
                '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                  '<div style="font-size:14px; font-weight:900; color:#fff;">ПОГОНЫ: ' + tName.toUpperCase() + '</div>' +
                  '<button type="button" class="vl-gov-btn red" data-pick-ep="none">Снять погоны</button>' +
                '</div>' +
                '<div style="display:grid; grid-template-columns:1fr 1fr; gap:7px; max-height:320px; overflow-y:auto;">' +
                  GOV_EPAULETTES_CATALOG.map((ep) => {
                    const isCur = target.factionEpaulettes === ep.id;
                    return (
                      '<button type="button" class="vl-gov-btn ' + (isCur ? 'green' : 'slate') + '" data-pick-ep="' + ep.id + '" style="display:flex; align-items:center; gap:10px; text-align:left; padding:7px 10px;">' +
                        VLGovUniformsAndEpaulettes.renderEpauletteMiniSvg(ep) +
                        '<span style="font-size:10.5px; line-height:1.2;">' + ep.name + '</span>' +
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
                  if (chosen === 'none') {
                    target.factionEpaulettes = null;
                    if (window.VLChat) VLChat.addMessage('[Правительство] Погоны с сотрудника ' + tName + ' сняты.', '#94A3B8');
                  } else {
                    target.factionEpaulettes = chosen;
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

    // Векторный превью-погон для меню выбора
    renderEpauletteMiniSvg(ep) {
      const w = 44;
      const h = 18;
      let inner = '<rect x="1" y="1" width="42" height="16" rx="2" fill="#172554" stroke="#eab308" stroke-width="1.3"/>';
      if (ep.kind === 'stripes') {
        if (ep.stripes === 1) {
          inner += '<line x1="3" y1="9" x2="36" y2="9" stroke="#ca8a04" stroke-width="1.4"/>';
        } else {
          inner += '<line x1="3" y1="6.5" x2="36" y2="6.5" stroke="#ca8a04" stroke-width="1.2"/>';
          inner += '<line x1="3" y1="11.5" x2="36" y2="11.5" stroke="#ca8a04" stroke-width="1.2"/>';
        }
        inner += '<circle cx="39" cy="9" r="2.2" fill="#facc15"/>';
      } else {
        inner += '<rect x="2.5" y="2.5" width="39" height="13" fill="none" stroke="#facc15" stroke-width="0.9" stroke-dasharray="2,1"/>';
      }
      const starCount = ep.stars || 1;
      for (let i = 0; i < starCount; i++) {
        const sx = 9 + i * 8;
        inner += '<circle cx="' + sx + '" cy="9" r="2.2" fill="#fde047"/>';
      }
      if (ep.eagle) {
        inner += '<circle cx="26" cy="9" r="3.4" fill="#facc15"/>';
      }
      return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" style="flex-shrink:0;">' + inner + '</svg>';
    },

    // Отрисовка 1 реалистичного погона на Canvas (используется в паре под капсулами ника)
    drawSingleEpauletteCanvas(ctx, x, y, ep) {
      const w = 32;
      const h = 13;
      ctx.save();
      ctx.translate(x, y);

      // Основа погона (тёмно-синее сукно с золотым кантом и скошенным краем)
      ctx.fillStyle = '#172a56';
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w - 4, 0);
      ctx.lineTo(w, h * 0.5);
      ctx.lineTo(w - 4, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (ep.kind === 'stripes') {
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1;
        if (ep.stripes === 1) {
          ctx.beginPath();
          ctx.moveTo(1.5, h * 0.5);
          ctx.lineTo(w - 6, h * 0.5);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(1.5, 4.3);
          ctx.lineTo(w - 6, 4.3);
          ctx.moveTo(1.5, h - 4.3);
          ctx.lineTo(w - 6, h - 4.3);
          ctx.stroke();
        }
        // Золотая форменная пуговица у края
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(w - 4.5, h * 0.5, 1.7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Шитое генеральское зигзагообразное поле
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(1.5, 1.5, w - 6.5, h - 3);
      }

      // Отрисовка золотых звёзд
      const drawGoldStar = (sx, sy, r) => {
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = '#854d0e';
        ctx.lineWidth = 0.4;
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const rad = k % 2 === 0 ? r : r * 0.44;
          const ang = (k * Math.PI) / 5 - Math.PI / 2;
          const px = sx + Math.cos(ang) * rad;
          const py = sy + Math.sin(ang) * rad;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };

      const rStar = ep.kind === 'general' ? 2.7 : (ep.starSize === 'med' ? 2.3 : 1.9);
      if (ep.stars === 1) {
        drawGoldStar(ep.eagle ? 8 : 12, h * 0.5, rStar);
      } else if (ep.stars === 2) {
        drawGoldStar(7, ep.kind === 'general' ? h * 0.5 : 4.2, rStar);
        drawGoldStar(ep.kind === 'general' ? 15 : 7, ep.kind === 'general' ? h * 0.5 : h - 4.2, rStar);
      } else if (ep.stars === 3) {
        if (ep.kind === 'general') {
          drawGoldStar(6.5, h * 0.5, rStar);
          drawGoldStar(13.5, h * 0.5, rStar);
          drawGoldStar(20.5, h * 0.5, rStar);
        } else {
          drawGoldStar(6, 4.1, rStar);
          drawGoldStar(6, h - 4.1, rStar);
          drawGoldStar(13, h * 0.5, rStar);
        }
      } else if (ep.stars === 4) {
        drawGoldStar(6, 4.1, rStar);
        drawGoldStar(6, h - 4.1, rStar);
        drawGoldStar(12.5, h * 0.5, rStar);
        drawGoldStar(19, h * 0.5, rStar);
      }

      // Золотой двуглавый орёл у действительного государственного советника
      if (ep.eagle) {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.ellipse(19.5, h * 0.5, 4.2, 3.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ca8a04';
        ctx.beginPath();
        ctx.arc(18.2, 3.8, 1.1, 0, Math.PI * 2);
        ctx.arc(20.8, 3.8, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    },

    // Отрисовка пары погон строго под ником и под капсулами статуса (если погоны надеты)
    drawOverheadEpaulettes(ctx, screenX, screenY, entity) {
      if (!entity || !entity.factionEpaulettes || entity.factionEpaulettes === 'none') return;
      const ep = GOV_EPAULETTES_CATALOG.find((x) => x.id === entity.factionEpaulettes);
      if (!ep) return;

      const pairY = screenY - 58;
      this.drawSingleEpauletteCanvas(ctx, screenX - 34, pairY, ep);
      this.drawSingleEpauletteCanvas(ctx, screenX + 2, pairY, ep);
    },
    // Перехват отрисовки персонажа: многослойные костюмы, женские волосы (спереди/сбоку/сзади), 2 погона под ником и 3D-анимация показа удостоверения
    hookCharacterRenderer() {
      const tryHook = () => {
        if (!window.VLCharacterRenderer || typeof VLCharacterRenderer.drawEntity !== 'function') {
          setTimeout(tryHook, 50);
          return;
        }
        if (VLCharacterRenderer.drawEntity._govUniformsHooked) return;

        const origDrawEntity = VLCharacterRenderer.drawEntity.bind(VLCharacterRenderer);
        const wrappedDrawEntity = function (ctx, entity, screenX, screenY) {
          const app = VLGovUniformsAndEpaulettes.getEntityAppearance(entity);
          const dir = entity?.dir || 'down';
          const isFemale = Boolean(app?.isFemale);
          const hairCol = app?.hairColor || '#4a3222';

          // 1. Задний слой женских длинных волос (когда персонаж стоит лицом или в профиль — волосы уходят назад за голову)
          if (isFemale && dir !== 'up') {
            VLGovUniformsAndEpaulettes.drawFemaleBackHair(ctx, screenX, screenY, dir, hairCol);
          }

          // Стандартная отрисовка тела/одежды
          origDrawEntity(ctx, entity, screenX, screenY);

          // 2. Поверх отрисовки — детализированные элементы костюмов Правительства (юбки, пуловер, полоски, балаклава, шлем, фуражка, пилотка, жилет ФСО)
          if (app && app.govStyle) {
            VLGovUniformsAndEpaulettes.drawGovOutfitDetails(ctx, screenX, screenY, dir, app);
          }

          // 3. Передний слой женских волос: когда стоит спиной ('up') — полностью закрывают затылок и шею; сбоку — прядь вдоль плеча
          if (isFemale) {
            VLGovUniformsAndEpaulettes.drawFemaleFrontOrBackOverlayHair(ctx, screenX, screenY, dir, hairCol);
          }

          // 4. Анимация поднятой руки с раскрытой книжкой удостоверения при показе
          if (entity && VLGovUniformsAndEpaulettes.showingAnimEntities.has(entity)) {
            VLGovUniformsAndEpaulettes.drawHoldingBadgeArm(ctx, screenX, screenY, dir);
          }

          // 5. Пара реалистичных погон под ником и под капсулами статуса (если погоны надеты)
          if (entity && !entity.isMasked) {
            VLGovUniformsAndEpaulettes.drawOverheadEpaulettes(ctx, screenX, screenY, entity);
          }
        };

        wrappedDrawEntity._govUniformsHooked = true;
        VLCharacterRenderer.drawEntity = wrappedDrawEntity;
      };
      tryHook();
    },

    drawFemaleBackHair(ctx, sx, sy, dir, hairCol) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = hairCol;
      if (dir === 'down') {
        // Волосы мягко ниспадают за спиной и плечами, не перекрывая лицо
        ctx.beginPath();
        ctx.roundRect(-8.5, -45, 17, 23, 6);
        ctx.fill();
      } else {
        const s = dir === 'right' ? 1 : -1;
        ctx.beginPath();
        ctx.roundRect(-s * 7.5 - 3.5, -45, 8.5, 22, 4);
        ctx.fill();
      }
      ctx.restore();
    },

    drawFemaleFrontOrBackOverlayHair(ctx, sx, sy, dir, hairCol) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = hairCol;
      if (dir === 'up') {
        // Когда персонаж стоит спиной — длинные волосы полностью скрывают затылок и шею
        ctx.beginPath();
        ctx.arc(0, -40, 7.6, 0, Math.PI * 2);
        ctx.roundRect(-7.8, -41, 15.6, 21, 5);
        ctx.fill();
      } else if (dir === 'down') {
        // Аккуратные боковые пряди у висков, лицо полностью открыто
        ctx.fillRect(-7.4, -42, 2.2, 13);
        ctx.fillRect(5.2, -42, 2.2, 13);
      } else {
        const s = dir === 'right' ? 1 : -1;
        ctx.beginPath();
        ctx.roundRect(-s * 5.2 - 3, -44, 6.5, 19, 3);
        ctx.fill();
      }
      ctx.restore();
    },

    drawGovOutfitDetails(ctx, sx, sy, dir, app) {
      const style = app.govStyle;
      ctx.save();
      ctx.translate(sx, sy);

      // Юбки-карандаш для женских комплектов (заменяют брючный просвет)
      if (style === 'f_white_skirt' || style === 'f_dark_skirt_pin' || style === 'f_blue_pilotka') {
        const skirtCol = style === 'f_blue_pilotka' ? '#174978' : (style === 'f_dark_skirt_pin' ? '#27272a' : '#14161a');
        ctx.fillStyle = skirtCol;
        if (dir === 'down' || dir === 'up') {
          ctx.beginPath();
          ctx.roundRect(-7.5, -20, 15, 11.5, 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.roundRect(-4.8, -20, 9.6, 11.5, 2);
          ctx.fill();
        }
      }

      // Чёрный пуловер с V-вырезом (Комплект 1)
      if (style === 'm_grey_pullover' && dir === 'down') {
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.moveTo(-4, -34);
        ctx.lineTo(0, -28);
        ctx.lineTo(4, -34);
        ctx.lineTo(4, -20);
        ctx.lineTo(-4, -20);
        ctx.closePath();
        ctx.fill();
      }

      // Белый нагрудный платок и тонкая полоска (Комплект 3)
      if (style === 'm_black_pinstripe' && dir === 'down') {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(3.2, -31.5, 3.2, 1.4);
      }

      // Тонкие вертикальные полоски на синем пиджаке (Комплект 6)
      if (style === 'm_blue_stripe' && (dir === 'down' || dir === 'up')) {
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.35)';
        ctx.lineWidth = 0.7;
        for (let px = -6; px <= 6; px += 3) {
          ctx.beginPath();
          ctx.moveTo(px, -34);
          ctx.lineTo(px, -19);
          ctx.stroke();
        }
      }

      // Значок-триколор на лацкане (Комплект 8.3) и очки (Комплект 8.2)
      if (style === 'f_dark_skirt_pin' && dir === 'down') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(3.5, -31, 2.4, 0.8);
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(3.5, -30.2, 2.4, 0.8);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(3.5, -29.4, 2.4, 0.8);
      }
      if (style === 'f_black_glasses' && dir === 'down') {
        ctx.strokeStyle = '#090d16';
        ctx.lineWidth = 0.85;
        ctx.strokeRect(-4.6, -41.5, 3.6, 2.4);
        ctx.strokeRect(1.0, -41.5, 3.6, 2.4);
        ctx.beginPath();
        ctx.moveTo(-1.0, -40.3);
        ctx.lineTo(1.0, -40.3);
        ctx.stroke();
      }

      // Мужская тактическая форма ФСО (балаклава + золотая надпись ФСО + кобура)
      if (style === 'm_fso_tactical') {
        if (dir === 'down') {
          ctx.fillStyle = '#090a0d';
          ctx.beginPath();
          ctx.arc(0, -39.5, 6.4, 0, Math.PI * 2);
          ctx.fill();
          // Прорезь для глаз
          ctx.fillStyle = '#ecc2a1';
          ctx.fillRect(-4.2, -41.6, 8.4, 2.3);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-2.8, -41.1, 1.3, 1.3);
          ctx.fillRect(1.5, -41.1, 1.3, 1.3);
          // Золотой шеврон ФСО на груди
          ctx.fillStyle = '#eab308';
          ctx.fillRect(2.2, -32.5, 4.2, 1.8);
        } else if (dir === 'left' || dir === 'right') {
          const s = dir === 'right' ? 1 : -1;
          ctx.fillStyle = '#090a0d';
          ctx.beginPath();
          ctx.arc(0, -39.5, 6.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ecc2a1';
          ctx.fillRect(s * 1.5, -41.6, s * 3.8, 2.2);
        }
      }

      // Женская тактическая форма ФСО (тактический шлем с очками и гарнитурой + разгрузка)
      if (style === 'f_fso_tactical') {
        ctx.fillStyle = '#0b0d12';
        ctx.beginPath();
        ctx.arc(0, -41.5, 7.2, Math.PI, 0);
        ctx.fill();
        if (dir === 'down') {
          // Тактические очки на шлеме
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.roundRect(-5.2, -45.2, 10.4, 3.2, 1.2);
          ctx.fill();
          ctx.stroke();
          // Патч триколора на бронежилете
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(-2, -32.8, 4, 0.8);
          ctx.fillStyle = '#1d4ed8';
          ctx.fillRect(-2, -32.0, 4, 0.8);
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(-2, -31.2, 4, 0.8);
        }
      }

      // Женская синяя пилотка с серебристой кокардой (Комплект 14)
      if (style === 'f_blue_pilotka') {
        ctx.fillStyle = '#174978';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-6.2, -44);
        ctx.lineTo(0, -49.5);
        ctx.lineTo(6.2, -44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        if (dir === 'down') {
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.arc(0, -46.2, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    },

    // Живая анимация поднятой руки с раскрытым удостоверением на карте
    drawHoldingBadgeArm(ctx, sx, sy, dir) {
      ctx.save();
      ctx.translate(sx, sy);

      const app = this.getEntityAppearance(this.getPlayer());
      const sleeveCol = app?.top?.sleeveColor || app?.top?.color || '#18181b';
      const handX = dir === 'left' ? -13 : 13;
      const handY = -43;

      ctx.strokeStyle = sleeveCol;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(dir === 'left' ? -6 : 6, -32);
      ctx.lineTo(handX, handY);
      ctx.stroke();

      // Раскрытая книжка удостоверения в руке
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(handX - 5.5, handY - 5, 11, 7.5);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(handX - 4.5, handY - 4, 4, 5.5);
      ctx.fillRect(handX + 0.5, handY - 4, 4, 5.5);

      ctx.restore();
    },

    // 3D-удостоверение сотрудника Правительства (как на скриншоте 5)
    createBadgeModalDOM() {
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-gov-id-overlay';
      overlay.id = 'vl-gov-id-overlay';
      overlay.innerHTML = '<div class="vl-gov-id-card" id="vl-gov-id-card"></div>';
      modalLayer.appendChild(overlay);

      overlay.addEventListener('mousedown', () => this.closeGovBadge());
    },

    renderMiniPortraitSvg(entity) {
      const app = this.getEntityAppearance(entity);
      const isFem = Boolean(app?.isFemale);
      const hair = app?.hairColor || '#3b281c';
      const jacket = app?.top?.color || '#18181b';
      const shirt = app?.top?.shirtColor || '#f8fafc';
      const tie = app?.top?.tieColor && app.top.tieColor !== 'none' ? app.top.tieColor : null;

      return (
        '<svg width="118" height="152" viewBox="0 0 118 152">' +
          (isFem ? '<rect x="30" y="34" width="58" height="76" rx="18" fill="' + hair + '"/>' : '') +
          '<path d="M18 152 C20 112, 36 102, 59 102 C82 102, 98 112, 100 152 Z" fill="' + jacket + '"/>' +
          '<polygon points="46,102 59,138 72,102" fill="' + shirt + '"/>' +
          (tie ? '<polygon points="56,105 62,105 64,136 59,142 54,136" fill="' + tie + '"/>' : '') +
          '<rect x="51" y="84" width="16" height="22" rx="6" fill="#e5b899"/>' +
          '<ellipse cx="59" cy="62" rx="21" ry="26" fill="#ecc2a1"/>' +
          '<path d="M38 56 C38 35, 80 35, 80 56 C78 44, 40 44, 38 56 Z" fill="' + hair + '"/>' +
          '<circle cx="51" cy="60" r="2.2" fill="#1e293b"/>' +
          '<circle cx="67" cy="60" r="2.2" fill="#1e293b"/>' +
          '<path d="M53 74 Q59 77 65 74" stroke="#9a6b52" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '</svg>'
      );
    },

    openGovBadge(holderEntity) {
      const ent = holderEntity || this.getPlayer();
      if (!ent || ent.factionId !== 'gov') {
        if (window.VLChat) VLChat.addMessage('[Система] Не доступно', '#EF4444');
        return;
      }

      const overlay = document.getElementById('vl-gov-id-overlay');
      const card = document.getElementById('vl-gov-id-card');
      if (!overlay || !card) return;

      const fullName = this.getEntityName(ent);
      const parts = fullName.split(/\s+/);
      const firstName = parts[0] || 'Денис';
      const lastName = parts[1] || 'Вишневский';
      const app = this.getEntityAppearance(ent);
      const genderText = app?.isFemale ? 'ЖЕН' : 'МУЖ';
      const rNum = Number(ent.factionRank) || 1;
      const rankTitle = window.VLGovFaction?.ranks?.[rNum] || ent.factionRankTitle || 'Сотрудник';
      const deptTitle = ent.factionDept || 'Отсутствует';

      const eagleWatermarkSvg =
        '<svg width="260" height="240" viewBox="0 0 200 180" style="position:absolute; right:16px; top:24px; opacity:0.08; pointer-events:none; z-index:1;">' +
          '<circle cx="100" cy="90" r="76" fill="none" stroke="#1e293b" stroke-width="6"/>' +
          '<path d="M45 95 Q70 45 100 72 Q130 45 155 95 Q128 115 100 135 Q72 115 45 95 Z" fill="#1e293b"/>' +
          '<circle cx="88" cy="54" r="9" fill="#1e293b"/>' +
          '<circle cx="112" cy="54" r="9" fill="#1e293b"/>' +
        '</svg>';

      const emblemSvg =
        '<svg width="34" height="30" viewBox="0 0 34 30">' +
          '<polygon points="17,2 32,28 24,28 17,15 10,28 2,28" fill="#4f46e5"/>' +
          '<polygon points="17,11 23,23 11,23" fill="#1e1b4b"/>' +
        '</svg>';

      card.innerHTML =
        eagleWatermarkSvg +
        '<div class="vl-gov-id-head">УДОСТОВЕРЕНИЕ СОТРУДНИКА</div>' +
        '<div class="vl-gov-id-grid">' +
          '<div class="vl-gov-id-photo">' + this.renderMiniPortraitSvg(ent) + '</div>' +
          '<div class="vl-gov-id-rows">' +
            '<div class="vl-gov-id-row"><span class="vl-gov-id-lbl">Фамилия</span><span class="vl-gov-id-val">' + lastName.toUpperCase() + '</span></div>' +
            '<div class="vl-gov-id-row"><span class="vl-gov-id-lbl">Имя</span><span class="vl-gov-id-val">' + firstName.toUpperCase() + '</span></div>' +
            '<div class="vl-gov-id-row"><span class="vl-gov-id-lbl">Пол</span><span class="vl-gov-id-val">' + genderText + '</span></div>' +
            '<div style="height:4px;"></div>' +
            '<div class="vl-gov-id-row"><span class="vl-gov-id-lbl">Организация</span><span class="vl-gov-id-val">Правительство</span></div>' +
            '<div class="vl-gov-id-row"><span class="vl-gov-id-lbl">Должность (звание)</span><span class="vl-gov-id-val">' + rankTitle + '</span></div>' +
            '<div class="vl-gov-id-row"><span class="vl-gov-id-lbl">Отдел</span><span class="vl-gov-id-val">' + deptTitle + '</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="vl-gov-id-foot">' +
          '<span style="font-size:9.5px; color:#64748b; font-weight:700;">Нажмите ЛКМ или ESC, чтобы убрать удостоверение</span>' +
          emblemSvg +
        '</div>';

      card.classList.remove('closing', 'revealed');
      overlay.classList.add('open');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          card.classList.add('revealed');
        });
      });

      this.triggerShowAnimation(ent);
    },

    closeGovBadge() {
      const overlay = document.getElementById('vl-gov-id-overlay');
      const card = document.getElementById('vl-gov-id-card');
      if (!overlay || !card || !overlay.classList.contains('open')) return;

      card.classList.remove('revealed');
      card.classList.add('closing');
      setTimeout(() => {
        overlay.classList.remove('open');
        card.classList.remove('closing');
      }, 260);
    },

    triggerShowAnimation(entity) {
      if (!entity) return;
      this.showingAnimEntities.set(entity, 3.2);
    },

    // Интеграция с документами и радиальным меню (себе и показ другому игроку/боту)
    hookDocumentsAndRadial() {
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

          VLBus.on('render:frame', ({ dt }) => {
            if (!this.showingAnimEntities.size) return;
            const step = Math.min(0.1, dt || 0.016);
            for (const [ent, left] of this.showingAnimEntities.entries()) {
              if (left - step <= 0) this.showingAnimEntities.delete(ent);
              else this.showingAnimEntities.set(ent, left - step);
            }
          });
        }

        if (window.VLRadial && typeof VLRadial.getFactionInteractMenu === 'function' && !VLRadial.getFactionInteractMenu._badgeHooked) {
          const origMenu = VLRadial.getFactionInteractMenu.bind(VLRadial);
          VLRadial.getFactionInteractMenu = function (target) {
            const menu = origMenu(target);
            const p = VLGovUniformsAndEpaulettes.getPlayer();
            if (p && p.factionId === 'gov' && menu && Array.isArray(menu.items)) {
              const pName = VLGovUniformsAndEpaulettes.getEntityName(p);
              const tName = VLGovUniformsAndEpaulettes.getEntityName(target);
              menu.items.unshift({
                id: 'gov_show_badge',
                label: 'Показать удостоверение',
                color: '#4F46E5',
                icon: 'badge_id',
                action: () => {
                  VLGovUniformsAndEpaulettes.openGovBadge(p);
                  if (window.VLChat) {
                    VLChat.addMessage('* ' + pName + ' достал из кармана и показал служебное удостоверение ' + tName + '.', '#E09EFF');
                  }
                  this.clearTargetHighlight();
                },
              });
            }
            return menu;
          };
          VLRadial.getFactionInteractMenu._badgeHooked = true;
        } else if (!window.VLRadial) {
          setTimeout(setup, 60);
        }
      };
      setup();
    },

    bindEvents() {
      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape') {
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
