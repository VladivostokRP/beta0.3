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

  // Все 10 погон юстиции / государственной службы 1-в-1 с картинки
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
    showingAnimEntities: new Map(),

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

    // HD-рендер одного погона в высоком разрешении (260x104) с текстурой сукна, кантом, зелёными просветами, гранёными 5-конечными звёздами и орлом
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

      // 1. Внешний объёмный контур погона со скошенным верхним углом (как на схеме юстиции)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(tipX, y0);
      ctx.lineTo(x0 + w, y0 + h * 0.5);
      ctx.lineTo(tipX, y0 + h);
      ctx.lineTo(x0, y0 + h);
      ctx.closePath();

      // Золотой металлический кант с градиентом
      const goldBorder = ctx.createLinearGradient(0, y0, 0, y0 + h);
      goldBorder.addColorStop(0, '#fef08a');
      goldBorder.addColorStop(0.5, '#eab308');
      goldBorder.addColorStop(1, '#a16207');
      ctx.fillStyle = goldBorder;
      ctx.fill();

      // 2. Внутреннее поле тёмно-синего сукна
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

      // Текстура переплетения нитей сукна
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
        // Зелёно-золотые просветы юстиции (1 или 2 просвета)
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
        // Шитое генеральское золотое поле с орнаментом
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

      // 3. Объёмная гербовая пуговица у скошенного края (для погон с просветами)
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

      // 4. Гранёная 5-конечная объёмная золотая звезда (10 лучевых граней со светотенью)
      const drawFacetedStar = (cx, cy, outerR) => {
        const innerR = outerR * 0.42;
        ctx.save();
        ctx.translate(cx, cy);

        // Тень от звезды на сукне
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

        // 10 отдельных граней звезды (светлое и тёмное золото поочерёдно)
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
        drawFacetedStar(x0 + 52, y0 + h * 0.50, rBig + 1);
        // Шитый золотой двуглавый орёл
        const ex = x0 + 124;
        const ey = y0 + h * 0.50;
        ctx.save();
        ctx.translate(ex, ey);
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(2, 2, 23, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        const eagleGrad = ctx.createRadialGradient(-4, -4, 3, 0, 0, 22);
        eagleGrad.addColorStop(0, '#fef9c3');
        eagleGrad.addColorStop(0.55, '#eab308');
        eagleGrad.addColorStop(1, '#92400e');
        ctx.fillStyle = eagleGrad;
        // Крылья и туловище орла
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.bezierCurveTo(14, -22, 25, -8, 22, 8);
        ctx.lineTo(10, 14);
        ctx.lineTo(0, 19);
        ctx.lineTo(-10, 14);
        ctx.lineTo(-22, 8);
        ctx.bezierCurveTo(-25, -8, -14, -22, 0, -14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#713f12';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Две головы и короны
        ctx.beginPath();
        ctx.arc(-6, -15, 4.2, 0, Math.PI * 2);
        ctx.arc(6, -15, 4.2, 0, Math.PI * 2);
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

    // Генерация полноростового превью костюма для меню «Сменить форму»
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

      const dummy = {
        dir: 'down',
        isMoving: false,
        walkPhase: 0,
        appearance: preset,
      };
      this.drawHighDetailGovCharacter(ctx, dummy, 0, 0, preset);

      ctx.restore();
      this.uniformPreviewCache[presetId] = c.toDataURL('image/png');
      return this.uniformPreviewCache[presetId];
    },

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

          // Окно «Сменить форму» с картинками всех 14 комплектов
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
                  if (target === this.getPlayer() && window.VLOutfits) {
                    VLOutfits.applyPresetToPlayer(key);
                  } else if (window.VLOutfits && VLOutfits.presets[key]) {
                    target.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[key]));
                  }
                  if (window.VLChat) VLChat.addMessage('[Правительство] Форма сотрудника ' + tName + ' изменена.', '#38BDF8');
                  this.closeSubModal();
                };
              });
            };
            VLGovFaction.openUniformPickerModal._picHook = true;
          }

          // Окно «Сменить погоны» с крупными детализированными HD-изображениями погон и кнопкой «Снять погоны»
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

    // Отрисовка пары строгих чётких погон строго под капсулами статуса (между капсулами и головой)
    drawOverheadEpaulettes(ctx, screenX, screenY, entity) {
      if (!entity || !entity.factionEpaulettes || entity.factionEpaulettes === 'none') return;
      const ep = GOV_EPAULETTES_CATALOG.find((x) => x.id === entity.factionEpaulettes);
      if (!ep) return;

      const hdCanvas = this.buildEpauletteHDCanvas(ep);
      const drawW = 34;
      const drawH = 13.5;
      const pairY = Math.round(screenY - 65);

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(hdCanvas, Math.round(screenX - drawW - 2), pairY, drawW, drawH);
      ctx.drawImage(hdCanvas, Math.round(screenX + 2), pairY, drawW, drawH);
      ctx.restore();
    },
    // Перехват отрисовки персонажа: многослойная детализированная форма, женские волосы при повороте, пара погон под плашкой и анимация удостоверения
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

          if (app && app.govStyle && !entity.isMasked) {
            VLGovUniformsAndEpaulettes.drawHighDetailGovCharacter(ctx, entity, screenX, screenY, app);
            if (typeof VLCharacterRenderer.drawNameplate === 'function') {
              VLCharacterRenderer.drawNameplate(ctx, entity, screenX, screenY);
            }
            VLGovUniformsAndEpaulettes.drawOverheadEpaulettes(ctx, screenX, screenY, entity);
            return;
          }

          origDrawEntity(ctx, entity, screenX, screenY);
          if (entity && !entity.isMasked) {
            VLGovUniformsAndEpaulettes.drawOverheadEpaulettes(ctx, screenX, screenY, entity);
          }
        };

        wrappedDrawEntity._govUniformsHooked = true;
        VLCharacterRenderer.drawEntity = wrappedDrawEntity;
      };
      tryHook();
    },

    // Многослойная реалистичная отрисовка всех 14 комплектов формы Правительства (вид спереди, со спины и в профиль)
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

      // 1. Мягкая многослойная контактная тень на земле
      const shGrad = ctx.createRadialGradient(0, 1, 2, 0, 1, 14);
      shGrad.addColorStop(0, 'rgba(0, 0, 0, 0.52)');
      shGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shGrad;
      ctx.beginPath();
      ctx.ellipse(0, 1, 14, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2. Задний слой женских длинных волос (когда смотрит лицом 'down' или в профиль — волосы за спиной и плечами)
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

      // 3. Ноги / Брюки / Капрон и обувь (со светотенью и складками сгиба)
      if (dir === 'down' || dir === 'up') {
        const legW = isFemale ? 4.3 : 5.2;
        [-3.4, 3.4].forEach((lx, idx) => {
          const lOff = idx === 0 ? swing * 0.45 : -swing * 0.45;
          const footY = -1 + lOff * 0.35;

          if (isSkirt) {
            // Стройные ноги в телесных колготках под юбкой
            ctx.fillStyle = '#dfb598';
            ctx.fillRect(lx - legW * 0.42, -13 - bob, legW * 0.84, 11);
            ctx.fillStyle = 'rgba(0,0,0,0.12)';
            ctx.fillRect(lx + legW * 0.15, -13 - bob, legW * 0.25, 11);
          } else {
            // Объёмные классические брюки со стрелкой и тенью по внутреннему шву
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

          // Детализированная обувь (лакированные туфли / лодочки / тактические берцы)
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
        // Вид в профиль (шаг с объёмной тенью задней ноги)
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

      // 4. Юбка-карандаш (для женских комплектов с юбкой)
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

      // 5. Задняя рука в профиль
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

      // 6. Торс / Многослойный пиджак / Китель / Бронежилет ФСО
      const torsoW = isFemale ? 13.6 : 15.6;
      const torsoH = isFemale ? 15.5 : 16.5;
      const torsoTop = -34.5 - bob;

      if (dir === 'down' || dir === 'up') {
        // Основной силуэт пиджака/кителя со светотенью по бокам
        const bodyGrad = ctx.createLinearGradient(-torsoW * 0.5, torsoTop, torsoW * 0.5, torsoTop);
        bodyGrad.addColorStop(0, jacketCol);
        bodyGrad.addColorStop(0.5, jacketCol);
        bodyGrad.addColorStop(1, lapelCol);
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.roundRect(-torsoW * 0.5, torsoTop, torsoW, torsoH, [3.5, 3.5, 1.5, 1.5]);
        ctx.fill();

        // Тонкая вертикальная полоска ткани (Комплекты 3 и 6)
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
            // Тактический разгрузочный жилет ФСО с подсумками, стропами и шевроном
            ctx.fillStyle = '#090a0e';
            ctx.fillRect(-torsoW * 0.5, torsoTop + torsoH - 2.6, torsoW, 2.8);
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(-1.6, torsoTop + torsoH - 2.4, 3.2, 2.4); // пряжка тактического пояса

            if (isFsoFemale) {
              // Объёмный плитник с 3 подсумками и патчем триколора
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

              // Патч триколора на груди
              ctx.fillStyle = '#ffffff'; ctx.fillRect(-2, torsoTop + 2.6, 4, 0.8);
              ctx.fillStyle = '#2563eb'; ctx.fillRect(-2, torsoTop + 3.4, 4, 0.8);
              ctx.fillStyle = '#dc2626'; ctx.fillRect(-2, torsoTop + 4.2, 4, 0.8);
            } else {
              // Нагрудные карманы с клапанами и золотая нашивка ФСО
              ctx.strokeStyle = '#272b36';
              ctx.lineWidth = 0.8;
              ctx.strokeRect(-5.8, torsoTop + 3.2, 4.2, 4.5);
              ctx.strokeRect(1.6, torsoTop + 3.2, 4.2, 4.5);
              ctx.fillStyle = '#eab308';
              ctx.fillRect(1.8, torsoTop + 1.6, 3.8, 1.3);
            }
          } else if (isBlueUniform) {
            // Ведомственный синий китель с золотыми пуговицами, белой рубашкой, галстуком и золотыми петлицами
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

            // Золотые петлицы на воротнике
            ctx.fillStyle = '#facc15';
            ctx.fillRect(-5.6, torsoTop + 1.2, 2.4, 1.3);
            ctx.fillRect(3.2, torsoTop + 1.2, 2.4, 1.3);

            // Ряд золотых пуговиц кителя
            [torsoTop + 8, torsoTop + 11, torsoTop + 14].forEach((by) => {
              ctx.fillStyle = '#facc15';
              ctx.beginPath();
              ctx.arc(0, by, 0.9, 0, Math.PI * 2);
              ctx.fill();
            });
          } else if (style === 'f_white_skirt') {
            // Приталенная белая блузка с пуговицами и складками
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
            // Классические пиджаки / жакеты с V-вырезом рубашки, лацканами, галстуком и ремнём
            const vDepth = style === 'm_navy_open' ? 12.5 : 9.5;
            ctx.fillStyle = shirtCol;
            ctx.beginPath();
            ctx.moveTo(-3.4, torsoTop);
            ctx.lineTo(0, torsoTop + vDepth);
            ctx.lineTo(3.4, torsoTop);
            ctx.closePath();
            ctx.fill();

            // Чёрный вязаный пуловер с V-вырезом (Комплект 1)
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

            // Галстук с узлом и светотенью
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

            // Отложные лацканы пиджака
            ctx.strokeStyle = lapelCol;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-3.8, torsoTop + 0.5);
            ctx.lineTo(-0.4, torsoTop + vDepth);
            ctx.moveTo(3.8, torsoTop + 0.5);
            ctx.lineTo(0.4, torsoTop + vDepth);
            ctx.stroke();

            // Белый нагрудный платок (Комплект 3) или значок-триколор (Комплект 8.3)
            if (style === 'm_black_pinstripe') {
              ctx.fillStyle = '#f8fafc';
              ctx.fillRect(3.2, torsoTop + 3.4, 3.1, 1.3);
            } else if (style === 'f_dark_skirt_pin') {
              ctx.fillStyle = '#ffffff'; ctx.fillRect(3.3, torsoTop + 3.2, 2.2, 0.7);
              ctx.fillStyle = '#2563eb'; ctx.fillRect(3.3, torsoTop + 3.9, 2.2, 0.7);
              ctx.fillStyle = '#dc2626'; ctx.fillRect(3.3, torsoTop + 4.6, 2.2, 0.7);
            }

            // Пуговицы пиджака
            ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
            ctx.beginPath();
            ctx.arc(0, torsoTop + vDepth + 2.2, 0.7, 0, Math.PI * 2);
            ctx.arc(0, torsoTop + vDepth + 5.0, 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Спина: центральный шов пиджака/кителя и шлица внизу
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.34)';
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(0, torsoTop + 1);
          ctx.lineTo(0, torsoTop + torsoH);
          ctx.stroke();
        }
      } else {
        // Вид в профиль
        ctx.fillStyle = jacketCol;
        ctx.beginPath();
        ctx.roundRect(-4.4, torsoTop, 8.8, torsoH, 3);
        ctx.fill();
      }

      // 7. Руки (с манжетами рубашки и складкой на локте)
      const armW = isFemale ? 3.5 : 4.2;
      if (dir === 'down' || dir === 'up') {
        [-torsoW * 0.5 - armW * 0.42, torsoW * 0.5 + armW * 0.42].forEach((ax, idx) => {
          const armSwing = idx === 0 ? -swing * 0.4 : swing * 0.4;
          ctx.fillStyle = sleeveCol;
          ctx.beginPath();
          ctx.roundRect(ax - armW * 0.5, torsoTop + 0.5 + armSwing * 0.25, armW, 13.5, 2);
          ctx.fill();

          if (!isFsoMale && !isFsoFemale && !isBlueUniform && style !== 'f_white_skirt') {
            ctx.fillStyle = shirtCol;
            ctx.fillRect(ax - armW * 0.45, torsoTop + 13.2 + armSwing * 0.25, armW * 0.9, 1.1);
          }

          // Кисти рук или тактические перчатки
          ctx.fillStyle = (isFsoMale || isFsoFemale) ? '#090a0d' : skin;
          ctx.beginPath();
          ctx.arc(ax, torsoTop + 15.2 + armSwing * 0.25, armW * 0.46, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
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

      // 8. Голова, лицо, очки, балаклава, тактический шлем, фуражка, пилотка и женские волосы
      const headY = -41 - bob;
      ctx.fillStyle = skinShade;
      ctx.fillRect(-2.2, -36.5 - bob, 4.4, 2.8);

      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, headY, 5.8, 0, Math.PI * 2);
      ctx.fill();

      if (isFsoMale) {
        // Балаклава ФСО + чёрная кепка с козырьком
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

        // Кепка ФСО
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
        // Женский тактический шлем ФСО с очками, гарнитурой и прядями волос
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
          // Тактические защитные очки на шлеме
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
        // Обычная причёска (мужская или женская)
        if (isFemale) {
          if (dir === 'up') {
            // Когда стоит спиной — длинные волосы полностью скрывают затылок и шею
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
          // Мужская строгая стрижка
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

        // Черты лица и очки (Комплект 8.2)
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

        // Фуражка с кокардой (Комплект 10) или женская пилотка (Комплект 14)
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

      // 9. Анимация поднятой руки с раскрытым удостоверением
      if (entity && this.showingAnimEntities.has(entity)) {
        const handX = dir === 'left' ? -13 : 13;
        const handY = -43 - bob;
        ctx.strokeStyle = sleeveCol;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(dir === 'left' ? -6 : 6, -32 - bob);
        ctx.lineTo(handX, handY);
        ctx.stroke();

        ctx.fillStyle = '#991b1b';
        ctx.fillRect(handX - 5.5, handY - 5, 11, 7.5);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(handX - 4.5, handY - 4, 4, 5.5);
        ctx.fillRect(handX + 0.5, handY - 4, 4, 5.5);
      }

      ctx.restore();
    },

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
