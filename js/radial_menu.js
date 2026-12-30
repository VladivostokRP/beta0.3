(function () {
  'use strict';

  function injectRadialStyles() {
    if (document.getElementById('vl-radial-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-radial-styles';
    style.textContent = `
      .vl-radial-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(5, 11, 22, 0.25) 0%, rgba(4, 9, 18, 0.56) 100%);
        display: none;
        align-items: center;
        justify-content: center;
        pointer-events: auto;
        z-index: 38;
        user-select: none;
        -webkit-user-select: none;
      }

      .vl-radial-overlay.open {
        display: flex;
      }

      .vl-radial-box {
        position: relative;
        width: 430px;
        height: 430px;
        max-width: 92vw;
        max-height: 92vw;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: vlRadZoom 0.14s cubic-bezier(0.2, 0.9, 0.3, 1);
      }

      @keyframes vlRadZoom {
        from { transform: scale(0.88); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }

      .vl-radial-svg {
        width: 100%;
        height: 100%;
        overflow: visible;
        filter: drop-shadow(0 16px 36px rgba(0, 0, 0, 0.82));
      }

      .vl-rad-sector {
        fill: rgba(14, 21, 34, 0.86);
        stroke: rgba(255, 255, 255, 0.12);
        stroke-width: 1.5;
        cursor: pointer;
        transition: fill 0.14s ease, stroke 0.14s ease;
      }

      .vl-rad-node {
        position: absolute;
        width: 74px;
        transform: translate(-50%, -50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        pointer-events: none;
        transition: transform 0.14s ease;
      }

      .vl-rad-node-lbl {
        font-family: 'Montserrat', sans-serif;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 0.25px;
        color: #e2e8f0;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.95);
        text-align: center;
        line-height: 1.1;
      }

      .vl-radial-center {
        position: absolute;
        width: 158px;
        height: 158px;
        border-radius: 50%;
        background: radial-gradient(circle, #18202e 0%, #0d131f 100%);
        border: 2px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.85), inset 0 0 18px rgba(56, 152, 255, 0.16);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 14px;
        text-align: center;
        cursor: pointer;
      }

      .vl-rad-cat {
        font-family: 'Montserrat', sans-serif;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 1px;
        color: #7cc4ff;
        text-transform: uppercase;
        margin-bottom: 4px;
      }

      .vl-rad-title {
        font-family: 'Montserrat', sans-serif;
        font-size: 14.5px;
        font-weight: 900;
        color: #ffffff;
        line-height: 1.15;
        margin-bottom: 8px;
      }

      .vl-rad-hints {
        display: flex;
        flex-direction: column;
        gap: 4px;
        align-items: center;
      }

      .vl-rad-hint-row {
        display: flex;
        align-items: center;
        gap: 5px;
        font-family: 'Roboto', sans-serif;
        font-size: 10px;
        color: #cbd5e1;
      }

      .vl-rad-key {
        font-family: 'Montserrat', sans-serif;
        font-size: 8.5px;
        font-weight: 800;
        color: #ffffff;
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.25);
        padding: 1.5px 5px;
        border-radius: 4px;
      }

      /* Плашка активного режима выбора персонажа */
      .vl-target-banner {
        position: absolute;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(12, 22, 38, 0.92);
        border: 1.5px solid rgba(239, 68, 68, 0.72);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.75);
        padding: 8px 16px;
        border-radius: 999px;
        display: none;
        align-items: center;
        gap: 10px;
        z-index: 25;
        pointer-events: auto;
      }

      .vl-target-banner.visible {
        display: flex;
      }

      .vl-target-banner-txt {
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        color: #fca5a5;
        letter-spacing: 0.3px;
      }

      .vl-target-cancel {
        font-family: 'Montserrat', sans-serif;
        font-size: 10px;
        font-weight: 800;
        color: #ffffff;
        background: rgba(239, 68, 68, 0.35);
        border: 1px solid rgba(239, 68, 68, 0.7);
        padding: 3px 9px;
        border-radius: 999px;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  // Уникальные кастомные векторные SVG-иконки для каждого пункта
  const RAD_ICONS = {
    garage: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 10L12 4L21 10V20H18V12H6V20H3V10Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 15H16M8 18H16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    phone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="18" r="1.1" fill="currentColor"/><path d="M10 5.5H14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    inventory: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8 8V6C8 4.34 9.34 3 11 3H13C14.66 3 16 4.34 16 6V8" stroke="currentColor" stroke-width="1.8"/><rect x="4" y="8" width="16" height="13" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M4 13H20M10 13V16H14V13" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
    docs: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 3H15L19 7V21H6V3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3V8H19M9 12H16M9 16H14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    interact: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M4 19C4.7 16 6.6 14.5 9 14.5C11.4 14.5 13.3 16 14 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M16 9H21M18.5 6.5V11.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    faction: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3L19 6V12C19 16.5 15.8 19.8 12 21C8.2 19.8 5 16.5 5 12V6L12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 8L13.2 10.6L16 11L14 12.9L14.5 15.6L12 14.3L9.5 15.6L10 12.9L8 11L10.8 10.6L12 8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
    medcard: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M12 8V16M8 12H16" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`,
    worklog: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="7" width="16" height="13" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M9 7V5C9 4.45 9.45 4 10 4H14C14.55 4 15 4.45 15 5V7M4 12H20" stroke="currentColor" stroke-width="1.8"/></svg>`,
    licenses: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="14" rx="2.5" stroke="currentColor" stroke-width="1.8"/><circle cx="8.5" cy="11" r="2" stroke="currentColor" stroke-width="1.6"/><path d="M13 10H17.5M13 14H17.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    passport: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.6" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 16.5C9.3 14.8 10.6 14 12 14C13.4 14 14.7 14.8 15.5 16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    badge_id: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M9 8.5L12 7L15 8.5V11.5C15 13.5 13.7 15 12 15.5C10.3 15 9 13.5 9 11.5V8.5Z" stroke="currentColor" stroke-width="1.6"/><path d="M8 17.5H16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    handshake: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 11L7.5 7L12 10.5L16.5 7L21 11L17 16L12 19L7 16L3 11Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 13L11.5 15.5M12.5 12L15 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    money: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.7"/><path d="M6.5 9.5H6.51M17.5 14.5H17.51" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    hr: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="2.8" stroke="currentColor" stroke-width="1.8"/><path d="M4 18.5C4.7 15.8 6.6 14.5 9 14.5C11.4 14.5 13.3 15.8 14 18.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M15.5 8H20.5M15.5 11.5H20.5M15.5 15H19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    kiss: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 19.5C12 19.5 4.5 14.5 4.5 9.2C4.5 6.8 6.4 5 8.7 5C10.1 5 11.3 5.7 12 6.8C12.7 5.7 13.9 5 15.3 5C17.6 5 19.5 6.8 19.5 9.2C19.5 14.5 12 19.5 12 19.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    hug: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="8.5" cy="7.5" r="2.3" stroke="currentColor" stroke-width="1.8"/><circle cx="15.5" cy="7.5" r="2.3" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 15C5.5 12.5 8 11.5 12 11.5C16 11.5 18.5 12.5 19.5 15M7 18.5L12 15L17 18.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    give_item: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 9L12 5L20 9V17L12 21L4 17V9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 9L12 13L20 9M12 13V21" stroke="currentColor" stroke-width="1.6"/></svg>`,
    invite: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="10" cy="8" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 19C5.3 16 7.3 14.5 10 14.5C12.7 14.5 14.7 16 15.5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M18 8V14M15 11H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    warn_add: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 4L21 19H3L12 4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 10V14M12 16.8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    warn_del: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 12.2L11 14.7L16 9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    promote: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 5L18 11M12 5L6 11M12 11L18 17M12 11L6 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    demote: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 19L18 13M12 19L6 13M12 13L18 7M12 13L6 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    uniform: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8 4L12 6L16 4L20 7L18 11L16 10V20H8V10L6 11L4 7L8 4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    dept: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="4" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="9" y="14" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.8"/><path d="M7 10V12H17V10M12 12V14" stroke="currentColor" stroke-width="1.6"/></svg>`,
    epaulettes: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8 5H16L17 19H7L8 5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9L13 11L15 11.3L13.5 12.7L13.8 14.7L12 13.7L10.2 14.7L10.5 12.7L9 11.3L11 11L12 9Z" stroke="currentColor" stroke-width="1.4"/></svg>`,
    dismiss: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/><path d="M9 9L15 15M15 9L9 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  };
  // Матрица фракций, прав рангов и служебной формы (настраивается лидером в будущем меню лидера)
  const VLFactionSystem = {
    factions: {
      mvd: {
        id: 'mvd',
        name: 'МВД России',
        badgeColor: '#2563eb',
        hasEpaulettes: true,
        rank1Uniform: 'mvd',
        departments: ['ППС', 'Уголовный розыск', 'ОМОН', 'Руководство'],
        rankPermissions: {
          1: {},
          8: { warn_give: true, warn_remove: true, change_dept: true },
          9: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, change_epaulettes: true },
          10: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, change_epaulettes: true, dismiss: true },
        },
      },
      dps: {
        id: 'dps',
        name: 'ДПС ГИБДД',
        badgeColor: '#0284c7',
        hasEpaulettes: true,
        rank1Uniform: 'dps',
        departments: ['ОБ ДПС', 'Мотобат', 'Спецрота', 'Руководство'],
        rankPermissions: {
          1: {},
          9: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, change_epaulettes: true },
          10: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, change_epaulettes: true, dismiss: true },
        },
      },
      smp: {
        id: 'smp',
        name: 'СМП Владивосток',
        badgeColor: '#dc2626',
        hasEpaulettes: false,
        rank1Uniform: 'medic',
        departments: ['Скорая помощь', 'Хирургия', 'Руководство'],
        rankPermissions: {
          1: {},
          9: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true },
          10: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, dismiss: true },
        },
      },
    },

    factionActions: {}, // уникальные действия конкретной фракции (настраиваются позже)

    registerFactionAction(factionId, action) {
      if (!this.factionActions[factionId]) this.factionActions[factionId] = [];
      this.factionActions[factionId].push(action);
    },

    hasPermission(actor, permKey) {
      if (!actor || !actor.factionId) return false;
      // Индивидуальные права, выданные лидером конкретному сотруднику/боту
      if (actor.customPermissions && typeof actor.customPermissions[permKey] === 'boolean') {
        return actor.customPermissions[permKey];
      }
      const f = this.factions[actor.factionId];
      if (!f) return false;
      const rank = Number(actor.factionRank) || 1;
      if (rank >= 10) return true; // Лидер имеет полный доступ
      const rPerms = f.rankPermissions[rank] || {};
      return Boolean(rPerms[permKey]);
    },

    // Приём персонажа во фракцию: автовыдача формы 1-го ранга и сохранение гражданской одежды
    hireMember(target, factionId) {
      const f = this.factions[factionId];
      if (!f || !target) return false;

      if (!target.civilianAppearance && target.appearance) {
        target.civilianAppearance = JSON.parse(JSON.stringify(target.appearance));
      }

      target.factionId = f.id;
      target.factionName = f.name;
      target.factionRank = 1;
      target.factionWarns = 0;
      target.factionDept = f.departments[0] || 'Основной отдел';
      target.badge = f.name;
      target.badgeColor = f.badgeColor;

      // Автоматически надеваем форму 1-го ранга, назначенную лидером
      if (window.VLOutfits && VLOutfits.presets[f.rank1Uniform]) {
        target.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[f.rank1Uniform]));
      }
      if (!target.documents) target.documents = {};
      target.documents.serviceBadge = {
        faction: f.name,
        rank: 1,
        dept: target.factionDept,
        owner: target.name,
      };
      return true;
    },

    // Увольнение (включая автоувольнение при 3/3 выговоров): снятие формы и возврат в гражданскую
    dismissMember(target, reason) {
      if (!target) return;
      target.factionId = null;
      target.factionName = null;
      target.factionRank = 0;
      target.factionWarns = 0;
      target.factionDept = null;
      target.badge = 'Гражданин';
      target.badgeColor = '#475569';

      if (target.documents) {
        delete target.documents.serviceBadge;
      }

      if (target.civilianAppearance) {
        target.appearance = JSON.parse(JSON.stringify(target.civilianAppearance));
      } else if (window.VLOutfits) {
        target.appearance = JSON.parse(JSON.stringify(VLOutfits.presets.start));
      }

      if (window.VLChat) {
        VLChat.addMessage(`[Фракция] ${target.name} уволен из организации (${reason || 'Решение руководства'}). Служебная форма снята.`, '#F87171');
      }
    },
  };

  // Задел на будущее: фабрика живых ботов с инвентарём, балансом, документами и внешностью
  const VLBotFactory = {
    createRandomBot(overrides) {
      const maleNames = ['Артём Ковалёв', 'Максим Волков', 'Кирилл Соколов', 'Илья Морозов', 'Роман Лебедев', 'Егор Новиков'];
      const femaleNames = ['Алина Ковалёва', 'Дарья Смирнова', 'Виктория Попова', 'Полина Васильева'];
      const isFemale = overrides?.gender === 'female' ? true : (overrides?.gender === 'male' ? false : Math.random() < 0.35);
      const pool = isFemale ? femaleNames : maleNames;
      const name = overrides?.name || pool[Math.floor(Math.random() * pool.length)];
      const age = overrides?.age || (19 + Math.floor(Math.random() * 26));
      const cash = overrides?.cash ?? (1200 + Math.floor(Math.random() * 18500));
      const bank = overrides?.bank ?? (5000 + Math.floor(Math.random() * 65000));
      const id = overrides?.id || (100 + Math.floor(Math.random() * 899));

      const topColors = ['#2563eb', '#475569', '#0f766e', '#7c2d12', '#374151', '#1d4ed8'];
      const chosenTop = topColors[Math.floor(Math.random() * topColors.length)];

      const civilianApp = {
        head: Math.random() < 0.5 ? { type: 'beanie', color: '#334155', trimColor: '#1e293b' } : { type: 'none' },
        top: { type: 'hoodie', color: chosenTop, accentColor: '#1e293b', sleeveColor: chosenTop },
        legs: { type: 'adidas_pants', color: '#181c22', stripeColor: Math.random() < 0.6 ? '#f4f7fb' : null },
        feet: { type: 'winter_boots', color: Math.random() < 0.5 ? '#d97706' : '#1e293b', soleColor: '#0f172a' },
      };

      const bot = {
        id,
        name,
        gender: isFemale ? 'Женский' : 'Мужской',
        age,
        x: overrides?.x || 0,
        y: overrides?.y || 0,
        z: 0,
        dir: overrides?.dir || 'down',
        health: 100,
        cash,
        bank,
        inventory: overrides?.inventory || [
          { id: 10, name: 'Смартфон', count: 1 },
          { id: 11, name: 'Бутылка воды', count: 1 },
        ],
        documents: {
          passport: {
            fullName: name,
            gender: isFemale ? 'Женский' : 'Мужской',
            age,
            series: `${2500 + Math.floor(Math.random() * 400)} ${100000 + Math.floor(Math.random() * 899999)}`,
            city: 'г. Владивосток',
          },
          medcard: { status: 'Здоров', bloodType: 'II (+)' },
          licenses: { categoryB: Math.random() < 0.7 },
        },
        factionId: null,
        factionName: null,
        factionRank: 0,
        factionWarns: 0,
        badge: 'Гражданин',
        badgeColor: '#475569',
        civilianAppearance: JSON.parse(JSON.stringify(civilianApp)),
        appearance: civilianApp,
      };

      if (overrides?.factionId && VLFactionSystem.factions[overrides.factionId]) {
        VLFactionSystem.hireMember(bot, overrides.factionId);
      }

      return bot;
    },
  };
  const VLRadial = {
    isOpen: false,
    holdKeyActive: false,
    hoveredIndex: -1,
    menuStack: [],
    currentMenu: null,

    // Выбор персонажа для взаимодействия по ЛКМ со световой подсветкой
    isSelectingTarget: false,
    selectedTarget: null,

    init() {
      injectRadialStyles();
      this.createDOM();
      this.bindEvents();
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      const hudLayer = document.getElementById('hud-layer');
      if (!modalLayer || !hudLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-radial-overlay';
      overlay.id = 'vl-radial-overlay';
      overlay.innerHTML = `
        <div class="vl-radial-box" id="vl-radial-box">
          <svg class="vl-radial-svg" id="vl-radial-svg" viewBox="-220 -220 440 440"></svg>
          <div id="vl-radial-nodes"></div>
          <div class="vl-radial-center" id="vl-radial-center">
            <div class="vl-rad-cat" id="vl-rad-cat">ДЕЙСТВИЕ</div>
            <div class="vl-rad-title" id="vl-rad-title">Меню</div>
            <div class="vl-rad-hints">
              <div class="vl-rad-hint-row"><span class="vl-rad-key">ЛКМ</span><span>Выбрать</span></div>
              <div class="vl-rad-hint-row"><span class="vl-rad-key">ПКМ</span><span id="vl-rad-back-lbl">Закрыть</span></div>
            </div>
          </div>
        </div>
      `;
      modalLayer.appendChild(overlay);

      // Плашка внизу при активном режиме выбора персонажа ЛКМ
      const banner = document.createElement('div');
      banner.className = 'vl-target-banner';
      banner.id = 'vl-target-banner';
      banner.innerHTML = `
        <span class="vl-target-banner-txt">[Система] Взаимодействие. Выберите персонажа (ЛКМ по персонажу)</span>
        <button type="button" class="vl-target-cancel" id="vl-target-cancel">Отмена</button>
      `;
      hudLayer.appendChild(banner);

      document.getElementById('vl-target-cancel')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cancelTargetSelection();
      });

      overlay.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.goBack();
      });

      overlay.addEventListener('mousedown', (e) => {
        if (e.button === 2) {
          e.preventDefault();
          this.goBack();
        } else if (e.target === overlay) {
          this.closeAll();
        }
      });

      document.getElementById('vl-radial-center')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.goBack();
      });
    },

    sayDenied() {
      if (window.VLChat) {
        VLChat.addMessage('[Система] Не доступно', '#EF4444');
      }
    },

    saySystem(text, color) {
      if (window.VLChat) {
        VLChat.addMessage(`[Система] ${text}`, color || '#EF4444');
      }
    },

    // 1. ГЛАВНОЕ МЕНЮ (6 секторов)
    getMainMenu() {
      const p = window.VLCore?.player;
      return {
        id: 'main',
        category: 'ДЕЙСТВИЕ',
        defaultTitle: 'Главное меню',
        items: [
          {
            id: 'garage',
            label: 'Мой гараж',
            color: '#2563EB',
            icon: 'garage',
            action: () => {
              if (window.VLBus) VLBus.emit('ui:open_garage');
              this.saySystem('У вас пока нет личного транспорта в гараже.', '#7CC4FF');
            },
          },
          {
            id: 'phone',
            label: 'Телефон',
            color: '#0EA5E9',
            icon: 'phone',
            action: () => {
              if (window.VLBus) VLBus.emit('ui:open_phone');
              this.saySystem('Смартфон активирован.', '#7CC4FF');
            },
          },
          {
            id: 'inventory',
            label: 'Инвентарь',
            color: '#10B981',
            icon: 'inventory',
            action: () => {
              if (window.VLBus) VLBus.emit('ui:open_inventory');
              this.saySystem(`Открыт инвентарь (предметов: ${p?.inventory?.length || 0}).`, '#34D399');
            },
          },
          {
            id: 'documents',
            label: 'Документы',
            color: '#38BDF8',
            icon: 'docs',
            keepOpen: true,
            action: () => this.pushMenu(this.getDocumentsMenu()),
          },
          {
            id: 'interaction',
            label: 'Взаимодействие',
            color: '#EAB308',
            icon: 'interact',
            action: () => {
              if (this.selectedTarget) {
                this.openMenu(this.getInteractionMenu(this.selectedTarget));
              } else {
                this.startTargetSelection();
              }
            },
          },
          {
            id: 'faction',
            label: 'Фракция',
            color: '#6366F1',
            icon: 'faction',
            action: () => {
              if (!p || !p.factionId) {
                this.sayDenied();
                return;
              }
              if (window.VLBus) VLBus.emit('ui:open_faction_menu', p.factionId);
              this.saySystem(`Открыто меню организации: ${p.factionName}`, '#818CF8');
            },
          },
        ],
      };
    },

    // 2. ПОДМЕНЮ ДОКУМЕНТЫ (5 секторов)
    getDocumentsMenu() {
      const p = window.VLCore?.player;
      return {
        id: 'documents',
        category: 'ДОКУМЕНТЫ',
        defaultTitle: 'Документы',
        items: [
          {
            id: 'medcard',
            label: 'Медкарта',
            color: '#EF4444',
            icon: 'medcard',
            action: () => {
              if (window.VLBus) VLBus.emit('ui:open_doc', 'medcard');
              this.saySystem(`Медкарта гражданина ${p?.shortName || 'Денис Вишневский'}: полностью здоров.`, '#FCA5A5');
            },
          },
          {
            id: 'worklog',
            label: 'Трудовая книжка',
            color: '#F59E0B',
            icon: 'worklog',
            action: () => {
              if (window.VLBus) VLBus.emit('ui:open_doc', 'worklog');
              this.saySystem('Трудовая книжка: записей о предыдущих местах службы нет.', '#FCD34D');
            },
          },
          {
            id: 'licenses',
            label: 'Лицензии',
            color: '#8B5CF6',
            icon: 'licenses',
            action: () => {
              if (window.VLBus) VLBus.emit('ui:open_doc', 'licenses');
              this.saySystem('Пакет лицензий: активные разрешения отсутствуют.', '#C4B5FD');
            },
          },
          {
            id: 'passport',
            label: 'Паспорт',
            color: '#2563EB',
            icon: 'passport',
            action: () => {
              if (window.VLBus) VLBus.emit('ui:open_doc', 'passport');
              this.saySystem(`Паспорт РФ: ${p?.shortName || 'Денис Вишневский'} | ID ${p?.id || 1} | Прописка: г. Владивосток`, '#93C5FD');
            },
          },
          {
            id: 'service_id',
            label: 'Удостоверение',
            color: '#DC2626',
            icon: 'badge_id',
            action: () => {
              if (!p || !p.factionId) {
                this.sayDenied();
                return;
              }
              if (window.VLBus) VLBus.emit('ui:open_doc', 'service_id');
              this.saySystem(`Служебное удостоверение: ${p.factionName} | Ранг: ${p.factionRank || 1}`, '#93C5FD');
            },
          },
        ],
      };
    },

    // 3. ПОДМЕНЮ ВЗАИМОДЕЙСТВИЕ С ВЫБРАННЫМ ПЕРСОНАЖЕМ (7 секторов)
    getInteractionMenu(target) {
      const p = window.VLCore?.player;
      const pName = p?.shortName || 'Денис Вишневский';
      const finishWithTarget = (fn) => {
        fn();
        this.clearTargetHighlight();
      };

      return {
        id: 'interaction',
        category: target.name.toUpperCase(),
        defaultTitle: 'Взаимодействие',
        items: [
          {
            id: 'handshake',
            label: 'Пожать руку',
            color: '#22C55E',
            icon: 'handshake',
            action: () => finishWithTarget(() => {
              if (window.VLChat) VLChat.addMessage(`* ${pName} пожал руку ${target.name}`, '#E09EFF');
            }),
          },
          {
            id: 'give_money',
            label: 'Передать деньги',
            color: '#10B981',
            icon: 'money',
            action: () => finishWithTarget(() => {
              if (window.VLBus) VLBus.emit('interact:give_money', target);
              this.saySystem(`Открыто окно передачи наличных игроку ${target.name}.`, '#34D399');
            }),
          },
          {
            id: 'faction_act',
            label: 'Фракция',
            color: '#3B82F6',
            icon: 'faction',
            keepOpen: true,
            action: () => {
              if (!p || !p.factionId) {
                this.sayDenied();
                this.closeAll();
                this.clearTargetHighlight();
                return;
              }
              this.pushMenu(this.getFactionInteractMenu(target));
            },
          },
          {
            id: 'faction_hr',
            label: 'Фракция: кадры',
            color: '#6366F1',
            icon: 'hr',
            keepOpen: true,
            action: () => {
              if (!p || !p.factionId) {
                this.sayDenied();
                this.closeAll();
                this.clearTargetHighlight();
                return;
              }
              this.pushMenu(this.getFactionHRMenu(target));
            },
          },
          {
            id: 'kiss',
            label: 'Поцеловать',
            color: '#EC4899',
            icon: 'kiss',
            action: () => finishWithTarget(() => {
              if (window.VLChat) VLChat.addMessage(`* ${pName} поцеловал ${target.name}`, '#F472B6');
            }),
          },
          {
            id: 'hug',
            label: 'Обнять',
            color: '#F97316',
            icon: 'hug',
            action: () => finishWithTarget(() => {
              if (window.VLChat) VLChat.addMessage(`* ${pName} крепко обнял ${target.name}`, '#FDBA74');
            }),
          },
          {
            id: 'give_item',
            label: 'Передать предмет',
            color: '#06B6D4',
            icon: 'give_item',
            action: () => finishWithTarget(() => {
              if (window.VLBus) VLBus.emit('interact:give_item', target);
              this.saySystem(`Выберите предмет из инвентаря для передачи ${target.name}.`, '#67E8F9');
            }),
          },
        ],
      };
    },

    // 4. ПОДМЕНЮ ФРАКЦИЯ: КАДРЫ (Динамически подстраивается под того, в нашей ли фракции цель)
    getFactionHRMenu(target) {
      const p = window.VLCore?.player;
      const f = VLFactionSystem.factions[p.factionId];
      const sameFaction = target.factionId && target.factionId === p.factionId;

      const execHR = (permKey, handler) => {
        if (!VLFactionSystem.hasPermission(p, permKey)) {
          this.sayDenied();
          this.clearTargetHighlight();
          return;
        }
        handler();
        this.clearTargetHighlight();
      };

      // Если человек НЕ в нашей фракции — кнопка «Принять»
      if (!sameFaction) {
        return {
          id: 'faction_hr_invite',
          category: 'КАДРЫ',
          defaultTitle: target.name,
          items: [
            {
              id: 'invite',
              label: 'Принять',
              color: '#10B981',
              icon: 'invite',
              action: () => execHR('invite', () => {
                if (target.factionId) {
                  this.saySystem('Гражданин уже состоит в другой организации.', '#EF4444');
                  return;
                }
                VLFactionSystem.hireMember(target, p.factionId);
                if (window.VLChat) {
                  VLChat.addMessage(`[Фракция] Вы приняли ${target.name} в ${f.name} (1 ранг). Форма выдана автоматически.`, '#34D399');
                }
              }),
            },
          ],
        };
      }

      // Если человек В НАШЕЙ фракции — полный набор кадровых кнопок (погоны только если есть у фракции)
      const hrItems = [
        {
          id: 'warn_give',
          label: 'Выдать выговор',
          color: '#F59E0B',
          icon: 'warn_add',
          action: () => execHR('warn_give', () => {
            target.factionWarns = (target.factionWarns || 0) + 1;
            if (target.factionWarns >= 3) {
              VLFactionSystem.dismissMember(target, '3/3 выговоров');
            } else if (window.VLChat) {
              VLChat.addMessage(`[Фракция] Сотруднику ${target.name} выдан выговор (${target.factionWarns}/3).`, '#FBBF24');
            }
          }),
        },
        {
          id: 'warn_remove',
          label: 'Снять выговор',
          color: '#22C55E',
          icon: 'warn_del',
          action: () => execHR('warn_remove', () => {
            target.factionWarns = Math.max(0, (target.factionWarns || 0) - 1);
            if (window.VLChat) {
              VLChat.addMessage(`[Фракция] С сотрудника ${target.name} снят выговор (${target.factionWarns}/3).`, '#34D399');
            }
          }),
        },
        {
          id: 'demote',
          label: 'Понизить',
          color: '#F97316',
          icon: 'demote',
          action: () => execHR('demote', () => {
            target.factionRank = Math.max(1, (target.factionRank || 1) - 1);
            if (window.VLChat) {
              VLChat.addMessage(`[Фракция] ${target.name} понижен до ${target.factionRank} ранга.`, '#FB923C');
            }
          }),
        },
        {
          id: 'promote',
          label: 'Повысить',
          color: '#3B82F6',
          icon: 'promote',
          action: () => execHR('promote', () => {
            target.factionRank = Math.min(10, (target.factionRank || 1) + 1);
            if (window.VLChat) {
              VLChat.addMessage(`[Фракция] ${target.name} повышен до ${target.factionRank} ранга.`, '#60A5FA');
            }
          }),
        },
        {
          id: 'change_uniform',
          label: 'Сменить форму',
          color: '#06B6D4',
          icon: 'uniform',
          action: () => execHR('change_uniform', () => {
            if (window.VLBus) VLBus.emit('faction:change_uniform', target);
            this.saySystem(`Смена служебной формы для ${target.name}.`, '#67E8F9');
          }),
        },
        {
          id: 'change_dept',
          label: 'Сменить отдел',
          color: '#8B5CF6',
          icon: 'dept',
          action: () => execHR('change_dept', () => {
            const depts = f?.departments || ['Основной отдел'];
            const nextIdx = (depts.indexOf(target.factionDept) + 1) % depts.length;
            target.factionDept = depts[nextIdx];
            if (window.VLChat) {
              VLChat.addMessage(`[Фракция] ${target.name} переведён в отдел: ${target.factionDept}.`, '#C4B5FD');
            }
          }),
        },
        {
          id: 'dismiss',
          label: 'Уволить',
          color: '#EF4444',
          icon: 'dismiss',
          action: () => execHR('dismiss', () => {
            VLFactionSystem.dismissMember(target, 'Уволен руководителем');
          }),
        },
      ];

      if (f && f.hasEpaulettes) {
        hrItems.push({
          id: 'change_epaulettes',
          label: 'Сменить погоны',
          color: '#EAB308',
          icon: 'epaulettes',
          action: () => execHR('change_epaulettes', () => {
            if (window.VLBus) VLBus.emit('faction:change_epaulettes', target);
            this.saySystem(`Обновлены знаки различия (погоны) для ${target.name}.`, '#FDE047');
          }),
        });
      }

      return {
        id: 'faction_hr_manage',
        category: 'КАДРЫ',
        defaultTitle: `${target.name} [${target.factionRank || 1}]`,
        items: hrItems,
      };
    },

    getFactionInteractMenu(target) {
      const p = window.VLCore?.player;
      const custom = VLFactionSystem.factionActions[p.factionId] || [];
      const items = custom.length
        ? custom.map((act) => ({
            ...act,
            action: () => {
              act.onSelect(target);
              this.clearTargetHighlight();
            },
          }))
        : [
            {
              id: 'check_docs',
              label: 'Проверить документы',
              color: '#3B82F6',
              icon: 'passport',
              action: () => {
                if (window.VLChat) {
                  const pass = target.documents?.passport;
                  VLChat.addMessage(
                    `[Проверка] Паспорт: ${target.name} | Возраст: ${target.age || 25} | Пол: ${target.gender || 'Мужской'} | Серия: ${pass?.series || '2519 482910'}`,
                    '#93C5FD'
                  );
                }
                this.clearTargetHighlight();
              },
            },
          ];

      return {
        id: 'faction_interact',
        category: p.factionName || 'ФРАКЦИЯ',
        defaultTitle: target.name,
        items,
      };
    },
        polarToCartesian(r, angleDeg) {
      const rad = ((angleDeg - 90) * Math.PI) / 180;
      return {
        x: r * Math.cos(rad),
        y: r * Math.sin(rad),
      };
    },

    createSectorPath(innerR, outerR, startAngle, endAngle) {
      const span = endAngle - startAngle;
      if (span >= 359) {
        return [
          `M 0 ${-outerR}`,
          `A ${outerR} ${outerR} 0 1 1 0 ${outerR}`,
          `A ${outerR} ${outerR} 0 1 1 0 ${-outerR}`,
          `M 0 ${-innerR}`,
          `A ${innerR} ${innerR} 0 1 0 0 ${innerR}`,
          `A ${innerR} ${innerR} 0 1 0 0 ${-innerR}`,
          'Z',
        ].join(' ');
      }

      const p1 = this.polarToCartesian(outerR, startAngle);
      const p2 = this.polarToCartesian(outerR, endAngle);
      const p3 = this.polarToCartesian(innerR, endAngle);
      const p4 = this.polarToCartesian(innerR, startAngle);
      const largeArc = span > 180 ? 1 : 0;

      return [
        `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
        `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
        `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
        `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
        'Z',
      ].join(' ');
    },

    renderWheel() {
      const svg = document.getElementById('vl-radial-svg');
      const nodesBox = document.getElementById('vl-radial-nodes');
      if (!svg || !nodesBox || !this.currentMenu) return;

      svg.innerHTML = '';
      nodesBox.innerHTML = '';

      document.getElementById('vl-rad-cat').textContent = this.currentMenu.category || 'ДЕЙСТВИЕ';
      document.getElementById('vl-rad-title').textContent = this.currentMenu.defaultTitle || 'Меню';
      document.getElementById('vl-rad-back-lbl').textContent = this.menuStack.length > 0 ? 'Назад' : 'Закрыть';

      const items = this.currentMenu.items || [];
      const count = items.length;
      if (!count) return;

      const svgNS = 'http://w3.org';
      const step = 360 / count;
      const gapDeg = count > 1 ? 2.4 : 0;
      const innerR = 86;
      const baseOuterR = 186;
      const activeOuterR = 208;

      items.forEach((item, idx) => {
        const startA = idx * step - step / 2 + gapDeg / 2;
        const endA = (idx + 1) * step - step / 2 - gapDeg / 2;
        const midA = idx * step;

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', this.createSectorPath(innerR, baseOuterR, startA, endA));
        path.setAttribute('class', 'vl-rad-sector');

        const basePos = this.polarToCartesian((innerR + baseOuterR) * 0.5, midA);
        const activePos = this.polarToCartesian((innerR + activeOuterR) * 0.52, midA);

        const node = document.createElement('div');
        node.className = 'vl-rad-node';
        node.style.left = `${(50 + (basePos.x / 440) * 100).toFixed(2)}%`;
        node.style.top = `${(50 + (basePos.y / 440) * 100).toFixed(2)}%`;
        node.style.color = '#e2e8f0';
        node.innerHTML = `
          ${RAD_ICONS[item.icon] || RAD_ICONS.interact}
          <span class="vl-rad-node-lbl">${item.label}</span>
        `;

        const setHovered = (state) => {
          if (state) {
            this.hoveredIndex = idx;
            path.setAttribute('d', this.createSectorPath(innerR, activeOuterR, startA, endA));
            path.style.fill = item.color || '#2563EB';
            path.style.stroke = '#ffffff';
            path.style.strokeWidth = '2';

            node.style.left = `${(50 + (activePos.x / 440) * 100).toFixed(2)}%`;
            node.style.top = `${(50 + (activePos.y / 440) * 100).toFixed(2)}%`;
            node.style.transform = 'translate(-50%, -50%) scale(1.08)';
            node.style.color = '#ffffff';

            document.getElementById('vl-rad-title').textContent = item.label;
          } else {
            if (this.hoveredIndex === idx) this.hoveredIndex = -1;
            path.setAttribute('d', this.createSectorPath(innerR, baseOuterR, startA, endA));
            path.style.fill = 'rgba(14, 21, 34, 0.86)';
            path.style.stroke = 'rgba(255, 255, 255, 0.14)';
            path.style.strokeWidth = '1.5';

            node.style.left = `${(50 + (basePos.x / 440) * 100).toFixed(2)}%`;
            node.style.top = `${(50 + (basePos.y / 440) * 100).toFixed(2)}%`;
            node.style.transform = 'translate(-50%, -50%) scale(1)';
            node.style.color = '#e2e8f0';

            document.getElementById('vl-rad-title').textContent = this.currentMenu.defaultTitle || 'Меню';
          }
        };

        path.addEventListener('mouseenter', () => setHovered(true));
        path.addEventListener('mouseleave', () => setHovered(false));
        path.addEventListener('mousedown', (e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          this.executeItem(item);
        });
        path.addEventListener('pointerup', (e) => {
          if (e.pointerType === 'touch') {
            e.preventDefault();
            e.stopPropagation();
            this.executeItem(item);
          }
        });

        svg.appendChild(path);
        nodesBox.appendChild(node);
      });
    },

    executeItem(item) {
      if (!item) return;
      if (!item.keepOpen) {
        this.closeAll();
      }
      if (typeof item.action === 'function') {
        item.action();
      }
    },

    openMenu(menuObj) {
      if (window.VLChat && VLChat.isOpen) return;
      if (window.VLBinder && VLBinder.isOpen) return;

      this.isOpen = true;
      this.hoveredIndex = -1;
      this.currentMenu = menuObj;
      this.renderWheel();
      document.getElementById('vl-radial-overlay')?.classList.add('open');
    },

    pushMenu(menuObj) {
      if (this.currentMenu) {
        this.menuStack.push(this.currentMenu);
      }
      this.openMenu(menuObj);
    },

    goBack() {
      if (this.menuStack.length > 0) {
        const prev = this.menuStack.pop();
        this.openMenu(prev);
      } else {
        this.closeAll();
      }
    },

    closeAll() {
      this.isOpen = false;
      this.holdKeyActive = false;
      this.hoveredIndex = -1;
      this.menuStack = [];
      this.currentMenu = null;
      document.getElementById('vl-radial-overlay')?.classList.remove('open');
    },

    startTargetSelection() {
      this.isSelectingTarget = true;
      document.getElementById('vl-target-banner')?.classList.add('visible');
      this.saySystem('Взаимодействие. Выберите персонажа.', '#EF4444');
    },

    cancelTargetSelection() {
      this.isSelectingTarget = false;
      document.getElementById('vl-target-banner')?.classList.remove('visible');
    },

    clearTargetHighlight() {
      this.selectedTarget = null;
      this.cancelTargetSelection();
    },

    findCharacterAtWorldPos(worldX, worldY) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return null;
      let closest = null;
      let minDist = 42;
      VLCharacters.npcs.forEach((npc) => {
        const dx = (npc.x || 0) - worldX;
        const dy = ((npc.y || 0) - 24) - worldY;
        const d = Math.hypot(dx, dy);
        if (d <= minDist) {
          minDist = d;
          closest = npc;
        }
      });
      return closest;
    },

    renderTargetHighlight(frame) {
      if (!this.selectedTarget || !frame || !frame.ctx) return;
      const { ctx, width, camX, camY, anchorScreenY } = frame;
      const t = this.selectedTarget;
      const sx = Math.round(width / 2 + ((t.x || 0) - camX));
      const sy = Math.round(anchorScreenY + ((t.y || 0) - camY));
      const pulse = 0.72 + 0.28 * Math.sin(performance.now() / 180);

      ctx.save();
      ctx.strokeStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 2, 22, 8.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      const aura = ctx.createRadialGradient(sx, sy - 28, 4, sx, sy - 28, 38);
      aura.addColorStop(0, `rgba(250, 204, 21, ${(0.24 * pulse).toFixed(2)})`);
      aura.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(sx, sy - 28, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    bindEvents() {
      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        const k = (e.key || '').toLowerCase();
        if (e.code === 'KeyR' || k === 'к') {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (e.repeat) return;

          if (!this.isOpen) {
            this.holdKeyActive = true;
            this.menuStack = [];
            const startMenu = this.selectedTarget
              ? this.getInteractionMenu(this.selectedTarget)
              : this.getMainMenu();
            this.openMenu(startMenu);
          }
        } else if (e.code === 'Escape') {
          if (this.isOpen) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeAll();
          } else if (this.isSelectingTarget || this.selectedTarget) {
            e.preventDefault();
            this.clearTargetHighlight();
          }
        }
      }, true);

      window.addEventListener('keyup', (e) => {
        const k = (e.key || '').toLowerCase();
        if ((e.code === 'KeyR' || k === 'к') && this.holdKeyActive) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.holdKeyActive = false;

          if (this.isOpen && this.currentMenu && this.hoveredIndex >= 0) {
            const item = this.currentMenu.items[this.hoveredIndex];
            this.executeItem(item);
          } else if (this.isOpen) {
            this.closeAll();
          }
        }
      }, true);

      if (window.VLBus) {
        VLBus.on('radial:toggle', () => {
          if (this.isOpen) {
            this.closeAll();
          } else {
            this.holdKeyActive = false;
            this.menuStack = [];
            const startMenu = this.selectedTarget
              ? this.getInteractionMenu(this.selectedTarget)
              : this.getMainMenu();
            this.openMenu(startMenu);
          }
        });

        VLBus.on('world:click', ({ worldX, worldY }) => {
          if (!this.isSelectingTarget) return;
          const hit = this.findCharacterAtWorldPos(worldX, worldY);
          if (hit) {
            this.selectedTarget = hit;
            this.cancelTargetSelection();
            this.menuStack = [];
            this.openMenu(this.getInteractionMenu(hit));
          } else {
            this.saySystem('Персонаж не найден. Нажмите ЛКМ по человеку или ESC для отмены.', '#FCA5A5');
          }
        });

        VLBus.on('world:rendered', (frame) => this.renderTargetHighlight(frame));
      }
    },
  };

  window.VLFactionSystem = VLFactionSystem;
  window.VLBotFactory = VLBotFactory;
  window.VLRadial = VLRadial;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLRadial.init());
  } else {
    VLRadial.init();
  }
})();
