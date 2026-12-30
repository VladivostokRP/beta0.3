(function () {
  'use strict';

  function injectDocumentsStyles() {
    if (document.getElementById('vl-docs-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-docs-styles';
    style.textContent = `
      .vl-doc-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(6, 12, 24, 0.42) 0%, rgba(3, 7, 16, 0.78) 100%);
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 42;
        perspective: 1600px;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
      }

      .vl-doc-overlay.open {
        display: flex;
      }

      .vl-doc-stage {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        transform-style: preserve-3d;
        animation: vlDocEnter 0.34s cubic-bezier(0.18, 0.9, 0.25, 1);
      }

      @keyframes vlDocEnter {
        from { opacity: 0; transform: translateY(28px) rotateX(12deg) scale(0.92); }
        to { opacity: 1; transform: translateY(0) rotateX(0deg) scale(1); }
      }

      /* Голографическая пластиковая карта (Паспорт / Лицензии / Удостоверение ТРК-МЗ) */
      .vl-holo-card {
        position: relative;
        width: 460px;
        height: 286px;
        max-width: 92vw;
        border-radius: 16px;
        background:
          radial-gradient(circle at 78% 22%, rgba(244, 114, 182, 0.28) 0%, transparent 48%),
          radial-gradient(circle at 22% 82%, rgba(56, 189, 248, 0.26) 0%, transparent 52%),
          linear-gradient(135deg, #f3eef5 0%, #e7edf5 48%, #efe6f0 100%);
        box-shadow:
          0 22px 48px rgba(0, 0, 0, 0.78),
          inset 0 0 0 1.5px rgba(255, 255, 255, 0.85),
          inset 0 0 24px rgba(168, 85, 247, 0.14);
        overflow: hidden;
        color: #1e293b;
        font-family: 'Roboto', sans-serif;
        padding: 18px 22px;
        box-sizing: border-box;
      }

      /* Защитный гильош-узор и водяной знак герба */
      .vl-holo-guilloche {
        position: absolute;
        inset: 0;
        background-image:
          repeating-linear-gradient(45deg, rgba(192, 132, 252, 0.06) 0px, rgba(192, 132, 252, 0.06) 2px, transparent 2px, transparent 8px),
          repeating-linear-gradient(-45deg, rgba(56, 189, 248, 0.06) 0px, rgba(56, 189, 248, 0.06) 2px, transparent 2px, transparent 8px);
        pointer-events: none;
      }

      .vl-holo-glare {
        position: absolute;
        inset: 0;
        background: linear-gradient(115deg, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.05) 38%, rgba(236, 72, 153, 0.08) 65%, rgba(255, 255, 255, 0.28) 100%);
        pointer-events: none;
      }

      .vl-holo-watermark {
        position: absolute;
        right: 54px;
        top: 50%;
        transform: translateY(-50%);
        width: 195px;
        height: 195px;
        opacity: 0.09;
        pointer-events: none;
      }

      .vl-holo-logo {
        position: absolute;
        right: 18px;
        bottom: 14px;
        width: 30px;
        height: 30px;
        opacity: 0.85;
      }

      /* Паспорт: стопка из 2 карточек с 3D-переездом и сменой местами */
      .vl-pass-deck {
        position: relative;
        width: 530px;
        height: 292px;
        max-width: 95vw;
        transform-style: preserve-3d;
      }

      .vl-pass-card {
        position: absolute;
        top: 0;
        width: 454px;
        height: 284px;
        max-width: 86vw;
        transition:
          transform 0.56s cubic-bezier(0.22, 0.9, 0.3, 1),
          left 0.56s cubic-bezier(0.22, 0.9, 0.3, 1),
          filter 0.4s ease;
        cursor: pointer;
      }

      .vl-pass-card.front {
        left: 0;
        z-index: 5;
        transform: translateZ(24px) rotateY(0deg);
        filter: brightness(1);
      }

      .vl-pass-card.back {
        left: 72px;
        z-index: 2;
        transform: translateZ(-26px) rotateY(-6deg) scale(0.96);
        filter: brightness(0.76);
      }

      .vl-doc-photo-box {
        width: 108px;
        height: 142px;
        border-radius: 10px;
        background: linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%);
        border: 2px solid #ffffff;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.18);
        overflow: hidden;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .vl-doc-photo-box canvas {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .vl-doc-title {
        font-family: 'Montserrat', sans-serif;
        font-size: 16px;
        font-weight: 900;
        letter-spacing: 0.6px;
        color: #1e293b;
        margin-bottom: 12px;
      }

      .vl-doc-row {
        display: flex;
        align-items: baseline;
        margin-bottom: 5.5px;
        font-size: 11.5px;
      }

      .vl-doc-lbl {
        width: 146px;
        color: #64748b;
        font-weight: 500;
        flex-shrink: 0;
      }

      .vl-doc-val {
        color: #0f172a;
        font-weight: 800;
        font-family: 'Montserrat', sans-serif;
        font-size: 11.5px;
      }

      /* Медицинская карта (реалистичный мятый бумажный бланк А5) */
      .vl-med-sheet {
        position: relative;
        width: 430px;
        height: 318px;
        max-width: 92vw;
        background:
          linear-gradient(148deg, #dbeafe 0%, #dbeafe 34%, #f8fafc 34.4%, #f8fafc 100%);
        box-shadow: 0 24px 50px rgba(0, 0, 0, 0.8), inset 0 0 32px rgba(148, 163, 184, 0.22);
        border-radius: 3px;
        padding: 20px 26px;
        box-sizing: border-box;
        color: #1e293b;
        font-family: 'Roboto', sans-serif;
        overflow: hidden;
        transform: rotate(-1.2deg);
      }

      .vl-med-stripes {
        position: absolute;
        top: 0;
        right: 34px;
        bottom: 0;
        width: 24px;
        border-left: 3px solid rgba(147, 197, 253, 0.65);
        border-right: 7px solid rgba(191, 219, 254, 0.7);
        pointer-events: none;
      }

      /* Служебное удостоверение-книжка (Бордовая кожа с полноценным 3D-раскрытием и закрытием) */
      .vl-idbook-scene {
        position: relative;
        width: 580px;
        height: 256px;
        max-width: 95vw;
        perspective: 1800px;
      }

      .vl-idbook-base {
        position: relative;
        width: 100%;
        height: 100%;
        background: #88131d;
        border-radius: 12px;
        padding: 7px;
        box-sizing: border-box;
        box-shadow: 0 24px 55px rgba(0, 0, 0, 0.85), inset 0 0 0 1.5px rgba(255, 255, 255, 0.16);
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }

      .vl-idbook-page {
        position: relative;
        background: linear-gradient(135deg, #d7e0e5 0%, #cad6dc 100%);
        border-radius: 7px;
        padding: 12px 14px;
        box-sizing: border-box;
        overflow: hidden;
        color: #1e293b;
        font-family: 'Roboto', sans-serif;
      }

      /* 3D-крышка обложки удостоверения (открывается и закрывается на 180 градусов) */
      .vl-idbook-cover {
        position: absolute;
        top: 0;
        right: 0;
        width: 50%;
        height: 100%;
        transform-origin: left center;
        transform-style: preserve-3d;
        transition: transform 0.72s cubic-bezier(0.24, 0.88, 0.28, 1);
        z-index: 12;
        pointer-events: none;
      }

      .vl-idbook-scene.opened .vl-idbook-cover {
        transform: rotateY(-180deg);
      }

      .vl-idbook-cover-front {
        position: absolute;
        inset: 0;
        backface-visibility: hidden;
        background: radial-gradient(circle at 30% 30%, #9f1222 0%, #6b0b14 100%);
        border-radius: 0 12px 12px 0;
        border: 2px solid #b91c1c;
        box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.55);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #fcd34d;
        text-align: center;
        padding: 16px;
      }

      /* Трудовая книга с 3D-перелистыванием страниц */
      .vl-work-book {
        position: relative;
        width: 590px;
        height: 364px;
        max-width: 95vw;
        background: #e2e8f0;
        border-radius: 10px;
        box-shadow: 0 26px 56px rgba(0, 0, 0, 0.85), inset 0 0 0 2px #94a3b8;
        display: grid;
        grid-template-columns: 1fr 1fr;
        overflow: hidden;
        perspective: 1800px;
      }

      .vl-work-spine {
        position: absolute;
        left: 50%;
        top: 0;
        bottom: 0;
        width: 18px;
        transform: translateX(-50%);
        background: linear-gradient(90deg, rgba(15, 23, 42, 0.04), rgba(15, 23, 42, 0.22), rgba(15, 23, 42, 0.04));
        z-index: 10;
        pointer-events: none;
      }

      .vl-work-page {
        position: relative;
        background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
        padding: 16px 18px;
        box-sizing: border-box;
        color: #1e293b;
        font-family: 'Roboto', sans-serif;
        cursor: pointer;
      }

      .vl-work-flip-leaf {
        position: absolute;
        top: 0;
        right: 0;
        width: 50%;
        height: 100%;
        background: #f8fafc;
        transform-origin: left center;
        box-shadow: -8px 0 24px rgba(0, 0, 0, 0.25);
        z-index: 15;
        pointer-events: none;
        animation: vlPageFlipAnim 0.48s cubic-bezier(0.25, 0.85, 0.35, 1) forwards;
      }

      @keyframes vlPageFlipAnim {
        0% { transform: rotateY(0deg); opacity: 0.95; }
        100% { transform: rotateY(-180deg); opacity: 0; }
      }

      .vl-stamp-box {
        border: 1.8px solid rgba(71, 85, 105, 0.55);
        background: rgba(203, 213, 225, 0.26);
        border-radius: 4px;
        padding: 7px 9px;
        margin: 8px 0;
        transform: rotate(-1.4deg);
        position: relative;
      }

      .vl-blue-seal {
        position: absolute;
        width: 54px;
        height: 54px;
        border-radius: 50%;
        border: 2px dashed rgba(37, 99, 235, 0.65);
        box-shadow: inset 0 0 0 3px rgba(59, 130, 246, 0.25);
        color: rgba(29, 78, 216, 0.75);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Montserrat', sans-serif;
        font-size: 7px;
        font-weight: 900;
        text-align: center;
        pointer-events: none;
      }

      .vl-doc-controls {
        margin-top: 14px;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .vl-doc-btn {
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(255, 255, 255, 0.24);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 10.5px;
        font-weight: 800;
        padding: 7px 14px;
        border-radius: 999px;
        cursor: pointer;
        transition: background 0.15s ease, transform 0.1s ease;
      }

      .vl-doc-btn:hover {
        background: #2563eb;
        transform: translateY(-1px);
      }
    `;
    document.head.appendChild(style);
  }
  // Реалистичный двуглавый орёл (водяной знак и тиснение)
  const EAGLE_WATERMARK_SVG = `<svg viewBox="0 0 120 120" fill="currentColor"><path d="M60 12L66 26L80 22L74 36L96 34L84 52L106 60L84 68L96 86L74 84L80 98L66 94L60 108L54 94L40 98L46 84L24 86L36 68L14 60L36 52L24 34L46 36L40 22L54 26L60 12Z"/><circle cx="60" cy="60" r="14" fill="rgba(255,255,255,0.45)"/></svg>`;

  // А-логотип в правом нижнем углу карточек
  const CARD_CORNER_LOGO_SVG = `<svg viewBox="0 0 40 40" fill="none"><path d="M20 4L36 35H28L20 19L12 35H4L20 4Z" fill="#d946ef"/><path d="M20 15L28 35H23L20 27L17 35H12L20 15Z" fill="#38bdf8"/></svg>`;

  // Рендер живого портрета персонажа (игрока или NPC) в его актуальной одежде
  function renderEntityPortrait(canvas, entity) {
    if (!canvas) return;
    canvas.width = 120;
    canvas.height = 156;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 0, 156);
    bg.addColorStop(0, '#eef2f6');
    bg.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 120, 156);

    if (window.VLCharacterRenderer && window.VLOutfits) {
      const app = entity?.appearance
        ? entity.appearance
        : (entity === window.VLCore?.player ? VLOutfits.resolvePlayerAppearance(entity) : VLOutfits.presets.start);

      ctx.save();
      ctx.translate(60, 212);
      ctx.scale(3.15, 3.15);
      VLCharacterRenderer.drawFrontOrBack(ctx, 'down', app, 0, 0, 0, false);
      ctx.restore();
    }
  }

  // Система служебных каналов связи (/r, /d, /gov) + команда выдачи лицензий (/givelic)
  function registerFactionRadioAndLicenses() {
    if (!window.VLCommands) {
      setTimeout(registerFactionRadioAndLicenses, 100);
      return;
    }

    const denyNoFaction = (chat) => {
      chat.addMessage('[Система] Не доступно', '#EF4444');
    };

    // Рация организации: [R] [Организация] Имя Фамилия, должность (Отдел): Текст
    VLCommands.register('/r', '[текст]', 'Рация организации', (args, chat) => {
      const p = window.VLCore?.player;
      if (!p || !p.factionId) return denyNoFaction(chat);
      const text = args.join(' ').trim();
      if (!text) return;

      const org = p.factionName || 'Организация';
      const name = p.shortName || 'Денис Вишневский';
      const rankTitle = p.factionRankTitle || `Ранг ${p.factionRank || 1}`;
      const dept = p.factionDept || 'Основной отдел';
      chat.addMessage(`[R] [${org}] ${name}, ${rankTitle} (${dept}): ${text}`, '#4ADE80');
    });

    // Волна департамента: [D] [Организация] Имя Фамилия: Текст
    VLCommands.register('/d', '[текст]', 'Волна департамента', (args, chat) => {
      const p = window.VLCore?.player;
      if (!p || !p.factionId) return denyNoFaction(chat);
      const text = args.join(' ').trim();
      if (!text) return;

      const org = p.factionName || 'Организация';
      const name = p.shortName || 'Денис Вишневский';
      chat.addMessage(`[D] [${org}] ${name}: ${text}`, '#38BDF8');
    });

    // Государственная волна: тёмно-синий текст, без имени, фамилии и тегов
    VLCommands.register('/gov', '[текст]', 'Государственная волна новостей', (args, chat) => {
      const p = window.VLCore?.player;
      if (!p || !p.factionId) return denyNoFaction(chat);
      const text = args.join(' ').trim();
      if (!text) return;

      chat.addMessage(text, '#1D4ED8');
    });

    // Команда выдачи лицензии себе (или выбранной цели): /givelic [a|b|c|air|water|weapon|business|all]
    VLCommands.register('/givelic', '[тип]', 'Выдать лицензию (a, b, c, air, water, weapon, business, all)', (args, chat) => {
      const p = window.VLCore?.player;
      if (!p) return;
      const target = window.VLRadial?.selectedTarget || p;
      const docs = VLDocuments.ensureEntityDocs(target);
      const key = (args[0] || 'all').toLowerCase();
      const today = '01.01.2027';

      const map = {
        a: 'catA',
        b: 'catB',
        c: 'catC',
        air: 'air',
        water: 'water',
        weapon: 'weapon',
        business: 'business',
      };

      if (key === 'all') {
        Object.keys(docs.licenses).forEach((k) => { docs.licenses[k] = today; });
        chat.addMessage(`[Система] Все лицензии выданы гражданину ${target.shortName || target.name}.`, '#34D399');
      } else if (map[key]) {
        docs.licenses[map[key]] = today;
        chat.addMessage(`[Система] Лицензия (${key.toUpperCase()}) выдана гражданину ${target.shortName || target.name}.`, '#34D399');
      } else {
        chat.addMessage('[Система] Доступные типы: a, b, c, air, water, weapon, business, all', '#FBBF24');
      }
    });
  }
  const VLDocuments = {
    isOpen: false,
    activeEntity: null,
    activeDocType: null,
    passportFlipped: false,
    idBookOpened: false,
    workSpreadIdx: 0,

    // Фракции, у которых удостоверение в виде бордовой книжки (фото 6); у ТРК и МЗ — карта (фото 7)
    bookletFactions: ['gov', 'fsb', 'mvd', 'dps', 'army', 'fsin'],

    init() {
      injectDocumentsStyles();
      this.createDOM();
      this.hookFactionWorklog();
      this.bindEvents();
      registerFactionRadioAndLicenses();
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-doc-overlay';
      overlay.id = 'vl-doc-overlay';
      overlay.innerHTML = `
        <div class="vl-doc-stage" id="vl-doc-stage"></div>
        <div class="vl-doc-controls" id="vl-doc-controls"></div>
      `;
      modalLayer.appendChild(overlay);

      overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) {
          this.close();
        }
      });
    },

    // Инициализация полного пакета документов для игрока или NPC
    ensureEntityDocs(entity) {
      if (!entity) return null;
      if (!entity.documents) entity.documents = {};

      const fullName = entity.shortName || entity.name || 'Денис Вишневский';
      const parts = fullName.split(' ');
      const firstName = parts[0] || 'Денис';
      const lastName = parts[1] || 'Вишневский';
      const isPlayer = entity === window.VLCore?.player;

      if (!entity.documents.passport) {
        entity.documents.passport = {
          firstName,
          lastName,
          gender: entity.gender || 'Мужской',
          birthDate: entity.birthDate || (isPlayer ? '14.05.2001' : '22.08.1998'),
          birthPlace: 'г. Владивосток',
          series: isPlayer ? '2527 000001' : `${2510 + Math.floor(Math.random() * 18)} ${100000 + Math.floor(Math.random() * 899999)}`,
          militaryId: isPlayer ? 'Не имеется' : (Math.random() < 0.5 ? 'Есть' : 'Не имеется'),
          lawAbiding: isPlayer ? 100 : (65 + Math.floor(Math.random() * 36)),
          maritalStatus: 'Не женат',
          yearsInRegion: isPlayer ? '1 год' : `${1 + Math.floor(Math.random() * 14)} лет`,
          regDate: '01.01.2027',
          crimesCount: 0,
        };
      }

      if (!entity.documents.medcard) {
        entity.documents.medcard = {
          series: isPlayer ? '1216826' : String(1000000 + Math.floor(Math.random() * 8999999)),
          firstName,
          lastName,
          status: 'Полностью здоровый',
          issueDate: '01.01.2027',
          doctor: 'Александр Морозов',
        };
      }

      // 7 отдельных лицензий (у NPC при спавне — рандомный набор)
      if (!entity.documents.licenses) {
        if (isPlayer) {
          entity.documents.licenses = {
            catA: null,
            catB: null,
            catC: null,
            air: null,
            water: null,
            weapon: null,
            business: null,
          };
        } else {
          const rndDate = () => (Math.random() < 0.42 ? '12.11.2026' : null);
          entity.documents.licenses = {
            catA: rndDate(),
            catB: Math.random() < 0.75 ? '05.09.2026' : null,
            catC: rndDate(),
            air: Math.random() < 0.15 ? '19.07.2026' : null,
            water: rndDate(),
            weapon: Math.random() < 0.25 ? '03.10.2026' : null,
            business: Math.random() < 0.18 ? '14.08.2026' : null,
          };
        }
      }

      if (!entity.documents.worklog) {
        entity.documents.worklog = {
          bookNumber: isPlayer ? 'I - 250 001' : `I - ${100 + Math.floor(Math.random() * 899)} ${100 + Math.floor(Math.random() * 899)}`,
          firstHiredDate: '01.01.2027',
          records: entity.factionId
            ? [{
                org: entity.factionName || 'Организация',
                rank: entity.factionRankTitle || `Ранг ${entity.factionRank || 1}`,
                hireDate: '01.01.2027',
                fireDate: null,
                duration: '1 дн.',
                reason: null,
              }]
            : [],
        };
      }

      return entity.documents;
    },

    // Автоматически вписываем приём и увольнение в Трудовую книгу
    hookFactionWorklog() {
      if (!window.VLFactionSystem) return;
      const origHire = VLFactionSystem.hireMember.bind(VLFactionSystem);
      VLFactionSystem.hireMember = (target, factionId) => {
        const ok = origHire(target, factionId);
        if (ok && target) {
          const docs = this.ensureEntityDocs(target);
          const f = VLFactionSystem.factions[factionId];
          docs.worklog.records.unshift({
            org: f ? f.name : factionId,
            rank: target.factionRankTitle || '1 ранг',
            hireDate: '01.01.2027',
            fireDate: null,
            duration: '1 дн.',
            reason: null,
          });
        }
        return ok;
      };

      const origDismiss = VLFactionSystem.dismissMember.bind(VLFactionSystem);
      VLFactionSystem.dismissMember = (target, reason) => {
        if (target) {
          const docs = this.ensureEntityDocs(target);
          const activeRec = docs.worklog.records.find((r) => !r.fireDate);
          if (activeRec) {
            activeRec.fireDate = '01.01.2027';
            activeRec.reason = reason || 'Собственное желание';
          }
        }
        origDismiss(target, reason);
      };
    },

    openFor(entity, docType) {
      const target = entity || window.VLCore?.player;
      if (!target) return;
      const docs = this.ensureEntityDocs(target);

      if (docType === 'service_id' && !target.factionId) {
        if (window.VLChat) VLChat.addMessage('[Система] Не доступно', '#EF4444');
        return;
      }

      this.isOpen = true;
      this.activeEntity = target;
      this.activeDocType = docType;
      this.passportFlipped = false;
      this.workSpreadIdx = 0;
      this.idBookOpened = false;

      document.getElementById('vl-doc-overlay')?.classList.add('open');
      this.renderCurrentDocument(docs);

      // Если открывается удостоверение-книжка — запускаем полноценную 3D-анимацию раскрытия обложки
      if (docType === 'service_id' && this.bookletFactions.includes(target.factionId)) {
        setTimeout(() => {
          this.idBookOpened = true;
          document.getElementById('vl-idbook-scene')?.classList.add('opened');
        }, 260);
      }
    },

    close() {
      if (!this.isOpen) return;

      // Если открыта книжка удостоверения — сначала проигрываем 3D-анимацию закрытия крышки!
      const bookScene = document.getElementById('vl-idbook-scene');
      if (this.activeDocType === 'service_id' && bookScene && this.idBookOpened) {
        this.idBookOpened = false;
        bookScene.classList.remove('opened');
        setTimeout(() => {
          this.isOpen = false;
          document.getElementById('vl-doc-overlay')?.classList.remove('open');
        }, 620);
        return;
      }

      this.isOpen = false;
      document.getElementById('vl-doc-overlay')?.classList.remove('open');
    },
    renderCurrentDocument(docs) {
      const stage = document.getElementById('vl-doc-stage');
      const controls = document.getElementById('vl-doc-controls');
      if (!stage || !controls) return;

      const t = this.activeDocType;
      if (t === 'passport') return this.renderPassport(stage, controls, docs.passport);
      if (t === 'licenses') return this.renderLicenses(stage, controls, docs.licenses);
      if (t === 'medcard') return this.renderMedcard(stage, controls, docs.medcard);
      if (t === 'service_id') return this.renderServiceId(stage, controls);
      if (t === 'worklog') return this.renderWorklog(stage, controls, docs.worklog);
    },

    // 1. ПАСПОРТ (2 карточки с 3D-анимацией смены местами по клику на заднюю карточку)
    renderPassport(stage, controls, pData) {
      stage.innerHTML = `
        <div class="vl-pass-deck">
          <!-- Карточка 1: Лицевая сторона (Фото 1) -->
          <div class="vl-holo-card vl-pass-card ${this.passportFlipped ? 'back' : 'front'}" id="vl-pass-c1">
            <div class="vl-holo-guilloche"></div>
            <div class="vl-holo-watermark">${EAGLE_WATERMARK_SVG}</div>
            <div class="vl-doc-title">ПАСПОРТ</div>

            <div style="display:flex; gap:18px; align-items:flex-start;">
              <div class="vl-doc-photo-box"><canvas id="vl-pass-photo"></canvas></div>
              <div style="flex:1; padding-top:2px;">
                <div class="vl-doc-row"><span class="vl-doc-lbl">Фамилия</span><span class="vl-doc-val">${pData.lastName.toUpperCase()}</span></div>
                <div class="vl-doc-row"><span class="vl-doc-lbl">Имя</span><span class="vl-doc-val">${pData.firstName.toUpperCase()}</span></div>
                <div class="vl-doc-row"><span class="vl-doc-lbl">Пол</span><span class="vl-doc-val">${pData.gender.toUpperCase().slice(0, 3)}</span></div>
                <div class="vl-doc-row"><span class="vl-doc-lbl">Дата рождения</span><span class="vl-doc-val">${pData.birthDate}</span></div>
                <div class="vl-doc-row"><span class="vl-doc-lbl">Место рождения</span><span class="vl-doc-val">${pData.birthPlace}</span></div>
                <div class="vl-doc-row" style="margin-top:22px;"><span class="vl-doc-lbl">Серия и номер</span><span class="vl-doc-val">${pData.series}</span></div>
              </div>
            </div>

            <div class="vl-holo-logo">${CARD_CORNER_LOGO_SVG}</div>
            <div class="vl-holo-glare"></div>
          </div>

          <!-- Карточка 2: Оборотная сторона (Фото 2) -->
          <div class="vl-holo-card vl-pass-card ${this.passportFlipped ? 'front' : 'back'}" id="vl-pass-c2">
            <div class="vl-holo-guilloche"></div>
            <div class="vl-holo-watermark">${EAGLE_WATERMARK_SVG}</div>
            <div class="vl-doc-title">ПАСПОРТ</div>

            <div style="padding-top:2px;">
              <div class="vl-doc-row"><span class="vl-doc-lbl" style="width:185px;">Военный билет</span><span class="vl-doc-val">${pData.militaryId}</span></div>
              <div class="vl-doc-row"><span class="vl-doc-lbl" style="width:185px;">Законопослушность</span><span class="vl-doc-val">${pData.lawAbiding}</span></div>
              <div class="vl-doc-row"><span class="vl-doc-lbl" style="width:185px;">Семейное положение</span><span class="vl-doc-val">${pData.maritalStatus}</span></div>
              <div class="vl-doc-row"><span class="vl-doc-lbl" style="width:185px;">Проживание в области</span><span class="vl-doc-val">${pData.yearsInRegion}</span></div>
              <div class="vl-doc-row"><span class="vl-doc-lbl" style="width:185px;">Дата регистрации</span><span class="vl-doc-val">${pData.regDate}</span></div>
              <div class="vl-doc-row"><span class="vl-doc-lbl" style="width:185px;">Количество судимостей</span><span class="vl-doc-val">${pData.crimesCount}</span></div>
              <div class="vl-doc-row" style="margin-top:16px;"><span class="vl-doc-lbl" style="width:185px;">Серия и номер</span><span class="vl-doc-val">${pData.series}</span></div>
            </div>

            <div class="vl-holo-logo">${CARD_CORNER_LOGO_SVG}</div>
            <div class="vl-holo-glare"></div>
          </div>
        </div>
      `;

      renderEntityPortrait(document.getElementById('vl-pass-photo'), this.activeEntity);

      const toggleFlip = () => {
        this.passportFlipped = !this.passportFlipped;
        document.getElementById('vl-pass-c1')?.classList.toggle('front', !this.passportFlipped);
        document.getElementById('vl-pass-c1')?.classList.toggle('back', this.passportFlipped);
        document.getElementById('vl-pass-c2')?.classList.toggle('front', this.passportFlipped);
        document.getElementById('vl-pass-c2')?.classList.toggle('back', !this.passportFlipped);
      };

      document.getElementById('vl-pass-c1').onclick = toggleFlip;
      document.getElementById('vl-pass-c2').onclick = toggleFlip;

      controls.innerHTML = `
        <button type="button" class="vl-doc-btn" id="vl-doc-flip">Перевернуть карточку</button>
        <button type="button" class="vl-doc-btn" id="vl-doc-close">Закрыть</button>
      `;
      document.getElementById('vl-doc-flip').onclick = toggleFlip;
      document.getElementById('vl-doc-close').onclick = () => this.close();
    },

    // 2. ЛИЦЕНЗИИ (строго ОДНА голографическая карточка по Фото 3 с 7 отдельными лицензиями)
    renderLicenses(stage, controls, lic) {
      const items = [
        { label: 'Водительское удостоверение кат. A', val: lic.catA },
        { label: 'Водительское удостоверение кат. B', val: lic.catB },
        { label: 'Водительское удостоверение кат. C', val: lic.catC },
        { label: 'Управление воздушным т/с', val: lic.air },
        { label: 'Управление водным т/с', val: lic.water },
        { label: 'Хранение и ношение оружия', val: lic.weapon },
        { label: 'Ведение коммерческой деятельности', val: lic.business },
      ];

      stage.innerHTML = `
        <div class="vl-holo-card" style="height:304px;">
          <div class="vl-holo-guilloche"></div>
          <div class="vl-holo-watermark" style="right:110px;">${EAGLE_WATERMARK_SVG}</div>

          <!-- Голографическая полоса справа с иконками авиации и оружия как на Фото 3 -->
          <div style="position:absolute; right:16px; top:18px; bottom:50px; width:135px; opacity:0.24; display:flex; flex-direction:column; justify-content:space-around; align-items:center; pointer-events:none; color:#0284c7;">
            <svg width="96" height="24" viewBox="0 0 100 24" fill="currentColor"><path d="M10 14L24 10L34 4L38 4L32 10L44 10L48 7L51 7L49 12L51 17L48 17L44 14L32 14L38 20L34 20L24 14L10 14Z"/><rect x="64" y="10" width="26" height="4" rx="2"/></svg>
            <svg width="96" height="24" viewBox="0 0 100 24" fill="currentColor"><path d="M8 10H36V14H24V19H18V14H8V10Z"/><path d="M56 10H88L92 14H74V19H68V14H56V10Z"/></svg>
            <svg width="96" height="24" viewBox="0 0 100 24" fill="currentColor"><circle cx="24" cy="12" r="8"/><circle cx="68" cy="12" r="8"/></svg>
          </div>

          <div class="vl-doc-title" style="margin-bottom:10px;">ЛИЦЕНЗИИ И РАЗРЕШЕНИЯ</div>
          <div>
            ${items.map((it) => `
              <div class="vl-doc-row" style="margin-bottom:5px;">
                <span class="vl-doc-lbl" style="width:236px;">${it.label}</span>
                <span class="vl-doc-val" style="color:${it.val ? '#0f172a' : '#94a3b8'};">${it.val || 'ОТСУТСТВУЕТ'}</span>
              </div>
            `).join('')}
          </div>

          <div class="vl-holo-logo">${CARD_CORNER_LOGO_SVG}</div>
          <div class="vl-holo-glare"></div>
        </div>
      `;

      controls.innerHTML = `<button type="button" class="vl-doc-btn" id="vl-doc-close">Закрыть</button>`;
      document.getElementById('vl-doc-close').onclick = () => this.close();
    },

    // 3. МЕДИЦИНСКАЯ КАРТА (по Фото 4 — мятый бланк А5 с печатью и росписью врача)
    renderMedcard(stage, controls, med) {
      stage.innerHTML = `
        <div class="vl-med-sheet">
          <div class="vl-med-stripes"></div>
          <div style="text-align:center; margin-bottom:18px;">
            <div style="font-size:10.5px; color:#64748b; font-weight:700;">Серия ${med.series}</div>
            <div style="font-family:'Montserrat',sans-serif; font-size:17px; font-weight:900; color:#1e293b; margin-top:2px;">Медицинская карта</div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
            <div>
              <div style="font-size:10px; color:#64748b;">Имя</div>
              <div style="font-size:13.5px; font-weight:700; color:#0f172a;">${med.firstName}</div>
            </div>
            <div>
              <div style="font-size:10px; color:#64748b;">Фамилия</div>
              <div style="font-size:13.5px; font-weight:700; color:#0f172a;">${med.lastName}</div>
            </div>
          </div>

          <div style="margin-bottom:18px;">
            <div style="font-size:10px; color:#64748b;">Статус</div>
            <div style="font-size:13.5px; font-weight:800; color:#0f172a;">${med.status}</div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; align-items:end;">
            <div>
              <div style="font-size:10px; color:#64748b;">Дата выдачи</div>
              <div style="font-size:13px; font-weight:700; color:#0f172a;">${med.issueDate}</div>
            </div>
            <div>
              <div style="font-size:10px; color:#64748b;">Врач</div>
              <div style="font-size:13px; font-weight:700; color:#0f172a;">${med.doctor}</div>
            </div>
          </div>

          <!-- Подпись врача и круглая синяя гербовая печать -->
          <div style="position:absolute; right:42px; bottom:56px; font-size:9.5px; color:#64748b;">Подпись врача</div>
          <svg width="78" height="34" viewBox="0 0 90 36" style="position:absolute; right:36px; bottom:26px;">
            <path d="M8 26 C22 6, 36 32, 48 14 C56 4, 62 28, 82 18" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          </svg>
          <div class="vl-blue-seal" style="right:48px; bottom:12px; width:64px; height:64px;">СМП<br>ВЛАДИВОСТОК</div>
        </div>
      `;

      controls.innerHTML = `<button type="button" class="vl-doc-btn" id="vl-doc-close">Закрыть</button>`;
      document.getElementById('vl-doc-close').onclick = () => this.close();
    },
    // 4. СЛУЖЕБНОЕ УДОСТОВЕРЕНИЕ (Фото 6 для Правительства/ФСБ/МВД/ДПС/Армии/ФСИН; Фото 7 для ТРК и МЗ)
    renderServiceId(stage, controls) {
      const t = this.activeEntity;
      const fId = t.factionId || 'mvd';
      const fName = t.factionName || 'МВД России';
      const fullName = t.shortName || t.name || 'Денис Вишневский';
      const parts = fullName.split(' ');
      const firstName = parts[0] || 'Денис';
      const lastName = parts[1] || 'Вишневский';
      const rankTitle = t.factionRankTitle || `Сотрудник (${t.factionRank || 1} ранг)`;
      const dept = t.factionDept || 'Отсутствует';

      const agencyHeaders = {
        gov: { top: 'ПРАВИТЕЛЬСТВО ПРИМОРСКОГО КРАЯ', short: 'ПРАВИТЕЛЬСТВО', side: 'ПРК' },
        fsb: { top: 'ФЕДЕРАЛЬНАЯ СЛУЖБА БЕЗОПАСНОСТИ', short: 'ФСБ РОССИИ', side: 'ФСБ' },
        mvd: { top: 'МИНИСТЕРСТВО ВНУТРЕННИХ ДЕЛ', short: 'МВД РОССИИ', side: 'МВД' },
        dps: { top: 'ГОСУДАРСТВЕННАЯ ИНСПЕКЦИЯ БДД', short: 'ДПС ГИБДД', side: 'ДПС' },
        army: { top: 'МИНИСТЕРСТВО ОБОРОНЫ РФ', short: 'ВООРУЖЁННЫЕ СИЛЫ', side: 'АРМИЯ' },
        fsin: { top: 'ФЕДЕРАЛЬНАЯ СЛУЖБА ИСПОЛНЕНИЯ НАКАЗАНИЙ', short: 'ФСИН РОССИИ', side: 'ФСИН' },
      };

      // Вариант Б (Фото 7): Пластиковая карта сотрудника для ТРК и МЗ (СМП)
      if (!this.bookletFactions.includes(fId)) {
        stage.innerHTML = `
          <div class="vl-holo-card">
            <div class="vl-holo-guilloche"></div>
            <div class="vl-holo-watermark">${EAGLE_WATERMARK_SVG}</div>
            <div class="vl-doc-title" style="font-size:15px;">УДОСТОВЕРЕНИЕ СОТРУДНИКА</div>

            <div style="display:flex; gap:18px; align-items:flex-start;">
              <div class="vl-doc-photo-box"><canvas id="vl-id-photo"></canvas></div>
              <div style="flex:1; padding-top:2px;">
                <div class="vl-doc-row"><span class="vl-doc-lbl">Фамилия</span><span class="vl-doc-val">${lastName.toUpperCase()}</span></div>
                <div class="vl-doc-row"><span class="vl-doc-lbl">Имя</span><span class="vl-doc-val">${firstName.toUpperCase()}</span></div>
                <div class="vl-doc-row"><span class="vl-doc-lbl">Пол</span><span class="vl-doc-val">${(t.gender || 'МУЖ').toUpperCase().slice(0, 3)}</span></div>
                <div class="vl-doc-row" style="margin-top:12px;"><span class="vl-doc-lbl">Организация</span><span class="vl-doc-val">${fName}</span></div>
                <div class="vl-doc-row"><span class="vl-doc-lbl">Должность (звание)</span><span class="vl-doc-val">${rankTitle}</span></div>
                <div class="vl-doc-row"><span class="vl-doc-lbl">Отдел</span><span class="vl-doc-val">${dept}</span></div>
              </div>
            </div>

            <div class="vl-holo-logo">${CARD_CORNER_LOGO_SVG}</div>
            <div class="vl-holo-glare"></div>
          </div>
        `;
        renderEntityPortrait(document.getElementById('vl-id-photo'), t);
        controls.innerHTML = `<button type="button" class="vl-doc-btn" id="vl-doc-close">Закрыть</button>`;
        document.getElementById('vl-doc-close').onclick = () => this.close();
        return;
      }

      // Вариант А (Фото 6): Бордовая служебная книжка с полноценной 3D-анимацией раскрытия и закрытия
      const meta = agencyHeaders[fId] || agencyHeaders.mvd;
      const certNum = 14000 + (t.id || 1) * 73;

      stage.innerHTML = `
        <div class="vl-idbook-scene" id="vl-idbook-scene">
          <div class="vl-idbook-base">
            <div class="vl-idbook-page" style="display:flex; gap:10px; align-items:center;">
              <div style="width:94px; text-align:center; border-right:2px solid #475569; padding-right:8px;">
                <div style="width:52px; height:52px; margin:0 auto 6px; color:#475569;">${EAGLE_WATERMARK_SVG}</div>
                <div style="font-family:'Montserrat',sans-serif; font-size:11px; font-weight:900; color:#334155; line-height:1.1;">${meta.short}</div>
                <div style="font-size:8px; color:#64748b; margin-top:6px;">ПРК №<br><strong style="color:#0f172a; font-size:9.5px;">${certNum}</strong></div>
              </div>
              <div style="flex:1; display:flex; flex-direction:column; align-items:center;">
                <div class="vl-doc-photo-box" style="width:92px; height:122px;"><canvas id="vl-book-photo"></canvas></div>
                <div style="font-size:8.5px; font-weight:800; color:#1e293b; margin-top:8px;">Л. № МО-${1000 + (t.id || 1)}</div>
              </div>
            </div>

            <div class="vl-idbook-page" style="text-align:center; display:flex; flex-direction:column; justify-content:space-between;">
              <div style="background:#f8fafc; border-radius:999px; padding:4px 8px; font-family:'Montserrat',sans-serif; font-size:8.5px; font-weight:900; color:#1e293b; box-shadow:0 1px 4px rgba(0,0,0,0.12);">
                ${meta.top}
              </div>

              <div>
                <div style="font-size:9.5px; color:#475569; font-weight:700;">УДОСТОВЕРЕНИЕ ПРК №${certNum}</div>
                <div style="font-family:'Montserrat',sans-serif; font-size:12px; font-weight:900; color:#0f172a; margin-top:3px;">${rankTitle}</div>
                <div style="font-family:'Montserrat',sans-serif; font-size:12px; font-weight:800; color:#1e293b; margin-top:1px;">${fullName}</div>
                <div style="font-size:9.5px; color:#475569; margin-top:4px;">отдел <strong style="color:#0f172a;">${dept}</strong></div>
              </div>

              <div style="font-size:8px; color:#334155; line-height:1.25;">
                Владельцу удостоверения разрешено хранение и ношение огнестрельного оружия и специальных средств
              </div>

              <div style="display:flex; justify-content:space-between; align-items:center; font-size:8px; color:#475569; padding:0 8px;">
                <span>Руководитель ведомства</span>
                <span style="font-style:italic; font-weight:800; font-size:11px; color:#0f172a;">V.D.</span>
              </div>
            </div>

            <div class="vl-idbook-cover">
              <div class="vl-idbook-cover-front">
                <div style="width:68px; height:68px; margin-bottom:10px;">${EAGLE_WATERMARK_SVG}</div>
                <div style="font-family:'Montserrat',sans-serif; font-size:12px; font-weight:900; letter-spacing:0.8px;">УДОСТОВЕРЕНИЕ</div>
                <div style="font-size:9px; margin-top:4px; opacity:0.85;">${meta.short}</div>
              </div>
            </div>
          </div>
        </div>
      `;

      renderEntityPortrait(document.getElementById('vl-book-photo'), t);

      controls.innerHTML = `
        <button type="button" class="vl-doc-btn" id="vl-book-toggle">Открыть / Закрыть книжку</button>
        <button type="button" class="vl-doc-btn" id="vl-doc-close">Убрать</button>
      `;

      document.getElementById('vl-book-toggle').onclick = () => {
        this.idBookOpened = !this.idBookOpened;
        document.getElementById('vl-idbook-scene')?.classList.toggle('opened', this.idBookOpened);
      };
      document.getElementById('vl-doc-close').onclick = () => this.close();
    },

    // 5. ТРУДОВАЯ КНИГА (Фото 1 и Фото 2 с 3D-перелистыванием страниц)
    renderWorklog(stage, controls, wData, animateFlip) {
      const fullName = this.activeEntity?.shortName || this.activeEntity?.name || 'Денис Вишневский';
      const records = wData.records || [];

      const renderRecordBlock = (rec, pageNum) => {
        if (!rec) {
          return `
            <div style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
              <div style="color:#94a3b8; font-size:11px; text-align:center; margin-top:110px;">Записи о службе отсутствуют</div>
              <div style="text-align:center; font-size:10px; color:#64748b;">${pageNum}</div>
            </div>
          `;
        }
        return `
          <div style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="border:1px solid #cbd5e1; border-radius:4px; padding:4px 7px; margin-bottom:8px;">
                <div style="font-size:8px; color:#64748b;">ОРГАНИЗАЦИЯ</div>
                <div style="font-family:'Montserrat',sans-serif; font-size:11px; font-weight:900; color:#dc2626; margin-top:2px;">${rec.org.toUpperCase()}</div>
              </div>
              <div style="font-size:8px; color:#64748b;">ИМЯ ФАМИЛИЯ</div>
              <div style="font-style:italic; font-weight:800; font-size:13px; color:#0f172a; margin-bottom:6px;">${fullName}</div>

              <div style="font-size:8px; color:#64748b;">ДОЛЖНОСТЬ</div>
              <div style="font-style:italic; font-weight:800; font-size:13px; color:#0f172a; margin-bottom:6px;">${rec.rank}</div>

              <div class="vl-stamp-box">
                <div style="display:flex; justify-content:space-between;">
                  <div>
                    <div style="font-size:7.5px; color:#475569;">ДАТА ПРИНЯТИЯ</div>
                    <div style="font-size:11px; font-weight:800; color:#0f172a;">${rec.hireDate}</div>
                  </div>
                  ${rec.fireDate ? `
                    <div>
                      <div style="font-size:7.5px; color:#dc2626;">ДАТА УВОЛЬНЕНИЯ</div>
                      <div style="font-size:11px; font-weight:800; color:#dc2626;">${rec.fireDate}</div>
                    </div>
                  ` : ''}
                </div>
                <div style="font-size:7.5px; color:#475569; margin-top:5px;">СТАЖ</div>
                <div style="font-size:11px; font-weight:800; color:#0f172a;">${rec.duration}</div>
                <div class="vl-blue-seal" style="right:6px; bottom:-12px;">КАДРЫ<br>РФ</div>
              </div>

              ${rec.fireDate ? `
                <div style="font-size:8px; color:#64748b; margin-top:8px;">ПРИЧИНА УВОЛЬНЕНИЯ</div>
                <div style="font-size:10.5px; font-weight:700; color:#1e293b;">${rec.reason || 'Не указана'}</div>
              ` : ''}
            </div>
            <div style="text-align:center; font-size:10px; color:#64748b;">${pageNum}</div>
          </div>
        `;
      };

      let leftHtml = '';
      let rightHtml = '';

      if (this.workSpreadIdx === 0) {
        const currentRec = records[0] || {
          org: this.activeEntity?.factionName || 'Без организации',
          rank: this.activeEntity?.factionRankTitle || 'Безработный',
          hireDate: wData.firstHiredDate,
          fireDate: null,
          duration: '1 дн.',
        };

        leftHtml = `
          <div style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div style="text-align:center; font-family:'Montserrat',sans-serif; font-size:14px; font-weight:900; color:#0f172a;">Трудовая книга</div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin:6px 0;">
              <div style="width:36px; height:42px; background:#b91c1c; border-radius:4px 4px 18px 18px; display:flex; align-items:center; justify-content:center; color:#fcd34d; padding:4px;">
                ${EAGLE_WATERMARK_SVG}
              </div>
              <div style="text-align:left; font-size:9px; color:#475569;">
                <div>НОМЕР</div>
                <div style="font-weight:800; color:#0f172a; font-size:10.5px;">${wData.bookNumber}</div>
                <div style="margin-top:3px;">ВПЕРВЫЕ УСТРОЕН</div>
                <div style="font-weight:800; color:#0f172a; font-size:10.5px;">${wData.firstHiredDate}</div>
              </div>
            </div>

            <div style="position:relative; display:flex; gap:10px; align-items:flex-end; flex:1; margin:4px 0;">
              <div style="width:16px; height:138px; background:repeating-linear-gradient(0deg, #1e293b 0px, #1e293b 2px, transparent 2px, transparent 5px);"></div>
              <div class="vl-doc-photo-box" style="width:116px; height:152px;"><canvas id="vl-work-photo"></canvas></div>
              <div class="vl-blue-seal" style="right:16px; bottom:54px;">МФЦ<br>ПРИМОРЬЕ</div>
              <svg width="64" height="28" viewBox="0 0 80 30" style="position:absolute; right:12px; bottom:18px;">
                <path d="M8 22 C24 4, 34 26, 48 12 C56 4, 64 24, 74 14" stroke="#0f172a" stroke-width="1.6" fill="none"/>
              </svg>
            </div>

            <div style="background:#ffffff; border:1px solid #cbd5e1; border-radius:4px; padding:5px; text-align:center; font-style:italic; font-weight:800; font-size:12.5px; color:#0f172a;">
              ${fullName}
            </div>
          </div>
        `;
        rightHtml = renderRecordBlock(currentRec, 2);
      } else {
        const recLeft = records[(this.workSpreadIdx - 1) * 2 + 1];
        const recRight = records[(this.workSpreadIdx - 1) * 2 + 2];
        leftHtml = renderRecordBlock(recLeft, this.workSpreadIdx * 2 + 1);
        rightHtml = renderRecordBlock(recRight, this.workSpreadIdx * 2 + 2);
      }

      stage.innerHTML = `
        <div class="vl-work-book">
          <div class="vl-work-spine"></div>
          <div class="vl-work-page" id="vl-work-left" title="Назад">${leftHtml}</div>
          <div class="vl-work-page" id="vl-work-right" title="Листать вперёд">${rightHtml}</div>
          ${animateFlip ? '<div class="vl-work-flip-leaf"></div>' : ''}
        </div>
      `;

      if (this.workSpreadIdx === 0) {
        renderEntityPortrait(document.getElementById('vl-work-photo'), this.activeEntity);
      }

      const maxSpread = Math.max(1, Math.ceil(records.length / 2));
      const nextSpread = () => {
        if (this.workSpreadIdx < maxSpread) {
          this.workSpreadIdx += 1;
          this.renderWorklog(stage, controls, wData, true);
        }
      };
      const prevSpread = () => {
        if (this.workSpreadIdx > 0) {
          this.workSpreadIdx -= 1;
          this.renderWorklog(stage, controls, wData, true);
        }
      };

      document.getElementById('vl-work-right').onclick = nextSpread;
      document.getElementById('vl-work-left').onclick = prevSpread;

      controls.innerHTML = `
        <button type="button" class="vl-doc-btn" id="vl-work-prev">◀ Стр.</button>
        <button type="button" class="vl-doc-btn" id="vl-work-next">Стр. ▶</button>
        <button type="button" class="vl-doc-btn" id="vl-doc-close">Закрыть</button>
      `;
      document.getElementById('vl-work-prev').onclick = prevSpread;
      document.getElementById('vl-work-next').onclick = nextSpread;
      document.getElementById('vl-doc-close').onclick = () => this.close();
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('ui:open_doc', (docType) => {
          this.openFor(window.VLCore?.player, docType);
        });
      }

      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape' && this.isOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.close();
        }
      }, true);
    },
  };

  window.VLDocuments = VLDocuments;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLDocuments.init());
  } else {
    VLDocuments.init();
  }
})();
