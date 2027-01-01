(function () {
  'use strict';

  function injectGovStyles() {
    const old = document.getElementById('vl-gov-tablet-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-tablet-styles';
    style.textContent = `
      .vl-gov-overlay {
        position: absolute;
        inset: 0;
        background: rgba(6, 9, 18, 0.84);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 47;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
        font-family: 'Montserrat', sans-serif;
        color: #f8fafc;
      }
      .vl-gov-overlay.open { display: flex; }

      .vl-gov-tablet {
        position: relative;
        width: min(1060px, 95vw);
        height: min(620px, 90vh);
        background: radial-gradient(circle at 18% 15%, #2f2559 0%, #1c1836 55%, #131126 100%);
        border: 1.5px solid rgba(148, 163, 184, 0.28);
        border-radius: 14px;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.92), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .vl-gov-topbar {
        height: 54px;
        padding: 0 22px;
        background: rgba(14, 12, 30, 0.65);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-shrink: 0;
      }

      .vl-gov-org-title {
        font-size: 22px;
        font-weight: 900;
        letter-spacing: 1px;
        color: #ffffff;
        text-transform: uppercase;
      }

      .vl-gov-filters {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }

      .vl-gov-select,
      .vl-gov-input {
        background: rgba(15, 14, 32, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 6px;
        padding: 7px 11px;
        color: #f8fafc;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 700;
        outline: none;
        user-select: text !important;
        -webkit-user-select: text !important;
      }
      .vl-gov-select:focus,
      .vl-gov-input:focus {
        border-color: #60a5fa;
      }

      .vl-gov-close-x {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 14px;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .vl-gov-close-x:hover { background: #dc2626; border-color: #fca5a5; }

      .vl-gov-main {
        flex: 1;
        display: grid;
        grid-template-columns: 196px 1fr;
        gap: 16px;
        padding: 16px 20px;
        overflow: hidden;
      }

      .vl-gov-sidebar {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .vl-gov-side-card {
        background: rgba(38, 32, 74, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 10px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .vl-gov-side-card.blue {
        background: linear-gradient(180deg, #2758b8 0%, #1d438f 100%);
        border: 1px solid rgba(147, 197, 253, 0.35);
      }

      .vl-gov-side-card.leader-box {
        background: rgba(20, 18, 42, 0.88);
        border: 1.5px solid rgba(255, 255, 255, 0.75);
        border-radius: 10px;
        padding: 11px 12px;
        cursor: pointer;
        text-align: center;
        transition: background 0.15s ease, transform 0.1s ease;
      }
      .vl-gov-side-card.leader-box:hover {
        background: rgba(38, 34, 76, 0.95);
      }

      .vl-gov-switch {
        position: relative;
        width: 56px;
        height: 28px;
        border-radius: 999px;
        background: #3d161b;
        border: 1.5px solid rgba(255, 255, 255, 0.25);
        cursor: pointer;
        transition: background 0.18s ease;
        flex-shrink: 0;
      }
      .vl-gov-switch.on { background: #1e8e49; border-color: #86efac; }
      .vl-gov-switch-knob {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #ffffff;
        transition: transform 0.18s ease;
      }
      .vl-gov-switch.on .vl-gov-switch-knob { transform: translateX(28px); }

      /* Строгие прямоугольные кнопки как на скриншоте 1-в-1 */
      .vl-gov-btn {
        padding: 9px 11px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: #2f62c4;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        text-align: center;
        letter-spacing: 0.2px;
        transition: filter 0.12s ease;
      }
      .vl-gov-btn:hover { filter: brightness(1.12); }
      .vl-gov-btn.green { background: #369e63; }
      .vl-gov-btn.orange { background: #c96842; }
      .vl-gov-btn.red { background: #bd3b3b; }
      .vl-gov-btn.purple { background: #7668a8; }
      .vl-gov-btn.slate {
        background: rgba(255, 255, 255, 0.16);
        border: 1px solid rgba(255, 255, 255, 0.24);
        color: #ffffff;
      }
      .vl-gov-btn.outline {
        background: rgba(20, 18, 42, 0.65);
        border: 1.5px solid rgba(255, 255, 255, 0.72);
        color: #ffffff;
      }

      .vl-gov-content {
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }

      .vl-gov-table-wrap {
        flex: 1;
        background: rgba(22, 19, 46, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .vl-gov-thead,
      .vl-gov-trow {
        display: grid;
        grid-template-columns: 50px 1.6fr 1.2fr 84px 1fr;
        align-items: center;
        padding: 9px 14px;
        gap: 8px;
      }

      .vl-gov-thead {
        background: rgba(45, 39, 84, 0.85);
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        font-size: 11px;
        font-weight: 800;
        color: #e2e8f0;
      }

      .vl-gov-tbody {
        flex: 1;
        overflow-y: auto;
      }

      .vl-gov-trow {
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        cursor: pointer;
        font-size: 12px;
        transition: background 0.12s ease;
      }
      .vl-gov-trow:hover { background: rgba(255, 255, 255, 0.06); }
      .vl-gov-trow.selected {
        background: rgba(96, 82, 158, 0.42);
        box-shadow: inset 3px 0 0 #ffffff;
      }

      /* Нижняя панель 1-в-1 по скриншоту: слева Форма/Погоны в белой рамке, по центру имя выбранного, справа сетка строгих кнопок */
      .vl-gov-bottom-bar {
        display: grid;
        grid-template-columns: 168px 150px 1fr;
        gap: 12px;
        align-items: center;
        background: rgba(18, 15, 38, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 10px;
        padding: 10px 12px;
      }

      .vl-gov-actions-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }

      /* Меню лидера */
      .vl-gov-leader-grid {
        flex: 1;
        display: grid;
        grid-template-columns: 230px 1fr;
        gap: 16px;
        padding: 16px 20px;
        overflow: hidden;
      }

      .vl-gov-ltab {
        padding: 11px 13px;
        border-radius: 8px;
        background: rgba(34, 29, 68, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #cbd5e1;
        cursor: pointer;
        text-align: left;
        transition: all 0.12s ease;
      }
      .vl-gov-ltab.active {
        background: rgba(65, 55, 125, 0.9);
        border-color: #ffffff;
        color: #ffffff;
      }

      .vl-gov-perm-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
        overflow-y: auto;
        padding-right: 4px;
      }

      .vl-gov-perm-card {
        background: rgba(28, 24, 58, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 8px;
        padding: 11px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .vl-gov-rank-row {
        background: rgba(28, 24, 58, 0.88);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 8px;
        padding: 8px 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: grab;
      }
      .vl-gov-rank-row.drag-over {
        border-color: #60a5fa;
        background: rgba(47, 98, 196, 0.28);
      }

      .vl-gov-submodal {
        position: absolute;
        inset: 0;
        background: rgba(6, 9, 18, 0.86);
        backdrop-filter: blur(6px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 55;
      }
      .vl-gov-submodal.open { display: flex; }

      .vl-gov-subcard {
        width: min(680px, 92vw);
        max-height: 82vh;
        background: #17152e;
        border: 1.5px solid rgba(255, 255, 255, 0.22);
        border-radius: 10px;
        padding: 16px 18px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92);
        display: flex;
        flex-direction: column;
        gap: 12px;
        overflow-y: auto;
      }

      /* Окно выдачи/изъятия лицензий по скриншоту пользователя */
      .vl-lic-overlay {
        position: absolute;
        inset: 0;
        background: rgba(5, 8, 16, 0.78);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 58;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-lic-overlay.open { display: flex; }

      .vl-lic-box {
        width: min(460px, 92vw);
        background: #18191c;
        border: 1.5px solid rgba(255, 255, 255, 0.12);
        border-radius: 8px;
        padding: 18px 20px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .vl-lic-title {
        font-size: 18px;
        font-weight: 900;
        color: #e69138;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .vl-lic-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 310px;
        overflow-y: auto;
      }

      .vl-lic-row {
        background: #101114;
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 5px;
        padding: 11px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        cursor: pointer;
        font-size: 12.5px;
        font-weight: 700;
        color: #f8fafc;
        transition: background 0.12s ease;
      }
      .vl-lic-row.active {
        background: #e69138;
        color: #111317;
      }
      .vl-lic-row .vl-lic-price {
        color: #e69138;
        font-weight: 800;
      }
      .vl-lic-row.active .vl-lic-price {
        color: #111317;
      }

      .vl-lic-btns {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-top: 4px;
      }
      .vl-lic-act-btn {
        height: 40px;
        border: none;
        border-radius: 5px;
        font-family: 'Montserrat', sans-serif;
        font-size: 13px;
        font-weight: 900;
        color: #ffffff;
        cursor: pointer;
        text-transform: uppercase;
      }
      .vl-lic-act-btn.give { background: linear-gradient(180deg, #34c759 0%, #248a3d 100%); }
      .vl-lic-act-btn.take { background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%); }
      .vl-lic-act-btn.close { background: #3a3d42; color: #e2e8f0; }

      .vl-chan-pill.locked {
        opacity: 0.42;
        cursor: not-allowed;
        filter: grayscale(0.7);
      }
    `;
    document.head.appendChild(style);
  }

  const LICENSE_CATALOG = [
    { key: 'catA', label: '1. Лицензия на мототранспорт (Кат. A)', priceText: '15 тысяч рублей' },
    { key: 'catB', label: '2. Водительское удостоверение (Кат. B)', priceText: '20 тысяч рублей' },
    { key: 'catC', label: '3. Грузовой транспорт (Кат. C)', priceText: '35 тысяч рублей' },
    { key: 'air', label: '4. Лицензия на полеты', priceText: '22 тысячи 500 рублей' },
    { key: 'water', label: '5. Лицензия на водный транспорт', priceText: '18 тысяч рублей' },
    { key: 'weapon', label: '6. Лицензия на оружие', priceText: '45 тысяч рублей' },
    { key: 'business', label: '7. Лицензия на бизнес', priceText: '150 тысяч рублей' },
  ];

  const VLGovFaction = {
    isOpen: false,
    viewMode: 'main',
    leaderTab: 'basic',
    leaderSelectedRank: 1,
    dragRankSrc: null,

    warehouseOpen: false,
    searchQuery: '',
    filterRank: 'all',
    filterDept: 'all',
    filterTag: 'all',
    selectedMemberId: null,

    licModalOpen: false,
    licModalMode: 'give',
    licTargetEntity: null,
    licSelectedKey: 'air',

    uniformRegistry: [
      { id: 'suit', name: 'Деловой костюм Правительства' },
      { id: 'start', name: 'Гражданская одежда (По умолчанию)' },
    ],
    epaulettesRegistry: [
      { id: 'none', name: 'Без погон' },
    ],
    // Пустой реестр автопарка — заполнится при подключении отдельного файла автомобилей Правительства
    fleetRegistry: [],

    ranks: {
      1: 'Стажёр',
      2: 'Секретарь',
      3: 'Охранник',
      4: 'Начальник охраны',
      5: 'Адвокат',
      6: 'Ревизор',
      7: 'Депутат',
      8: 'Министр',
      9: 'Вице-губернатор',
      10: 'Губернатор',
    },

    departments: [
      { id: 'apparat', name: 'Аппарат Губернатора' },
      { id: 'fso', name: 'Служба безопасности (ФСО)' },
      { id: 'ministry', name: 'Министерство финансов' },
      { id: 'law', name: 'Коллегия адвокатов' },
    ],

    rankUniforms: {
      1: 'suit', 2: 'suit', 3: 'suit', 4: 'suit', 5: 'suit',
      6: 'suit', 7: 'suit', 8: 'suit', 9: 'suit', 10: 'suit',
    },

    basicRightsDef: [
      { key: 'cuff', label: 'Надеть / Снять наручники', desc: 'Применение спецсредств на гражданина' },
      { key: 'escort', label: 'Вести за собой', desc: 'Конвоирование задержанного гражданина' },
      { key: 'give_lic', label: 'Выдавать лицензии', desc: 'Оформление лицензий гражданам' },
      { key: 'take_lic', label: 'Изымать лицензии', desc: 'Аннулирование лицензий у нарушителей' },
      { key: 'give_wanted', label: 'Выдать розыск', desc: 'Объявление гражданина в федеральный розыск' },
      { key: 'clear_wanted', label: 'Снять розыск', desc: 'Снятие уровня розыска с гражданина' },
      { key: 'dismiss_other', label: 'Увольнять сотрудников других фракций', desc: 'Государственный надзор и увольнение из гос. орг.' },
    ],

    factionRightsDef: [
      { key: 'dismiss', label: 'Увольнять', desc: 'Увольнение сотрудников из Правительства' },
      { key: 'invite', label: 'Принимать', desc: 'Приём граждан в Правительство на 1 ранг' },
      { key: 'demote', label: 'Понижать', desc: 'Понижение ранга сотрудника' },
      { key: 'promote', label: 'Повышать', desc: 'Повышение ранга сотрудника' },
      { key: 'change_uniform', label: 'Менять форму', desc: 'Смена служебной формы сотрудникам' },
      { key: 'change_epaulettes', label: 'Менять погоны', desc: 'Смена погон и знаков различия' },
      { key: 'change_tag', label: 'Менять тэг', desc: 'Установка служебного тэга в планшете' },
      { key: 'dep_chat', label: 'Департамент', desc: 'Доступ к волне департамента (/d)' },
      { key: 'gov_wave', label: 'Госволна', desc: 'Доступ к государственной волне (/gov)' },
      { key: 'warehouse', label: 'Склад (открывать / закрывать)', desc: 'Управление доступом к складу фракции' },
      { key: 'bonus', label: 'Премии', desc: 'Выдача денежных премий сотрудникам' },
      { key: 'respawn_cars', label: 'Респавн всего авто', desc: 'Удаление с карты всех авто фракции' },
    ],

    rankPermissions: {},
    wantedList: [],
    cuffedEntities: new Set(),
    escortingTarget: null,

    init() {
      injectGovStyles();
      this.initDefaultPermissions();
      this.createDOM();
      this.registerUniversalSetfrac();
      this.hookChatChannelsAndGovWave();
      this.hookRadialAndInteractions();
      this.bindFrameEscortLoop();
      this.bindEvents();
    },

    getPlayer() {
      return window.VLCharacters?.player || window.VLCore?.player || null;
    },

    getEntityName(ent) {
      if (!ent) return 'Неизвестный';
      return ent._realShortName || ent._realName || ent.shortName || ent.name || 'Денис Вишневский';
    },

    getMaxRank() {
      const nums = Object.keys(this.ranks).map(Number).filter((n) => Number.isFinite(n));
      return nums.length ? Math.max(...nums) : 10;
    },

    isFactionLeader(entity) {
      if (!entity || entity.factionId !== 'gov') return false;
      return Number(entity.factionRank) >= this.getMaxRank();
    },

    initDefaultPermissions() {
      for (let r = 1; r <= 10; r++) {
        this.rankPermissions[r] = {};
        if (r === 10) {
          this.basicRightsDef.forEach((d) => { this.rankPermissions[r][d.key] = true; });
          this.factionRightsDef.forEach((d) => { this.rankPermissions[r][d.key] = true; });
        } else if (r === 9) {
          ['cuff', 'escort', 'give_lic', 'take_lic', 'give_wanted', 'clear_wanted', 'invite', 'dismiss', 'promote', 'demote', 'change_uniform', 'change_epaulettes', 'change_tag', 'dep_chat', 'gov_wave', 'warehouse', 'bonus', 'respawn_cars'].forEach((k) => {
            this.rankPermissions[r][k] = true;
          });
        } else if (r >= 5) {
          ['give_lic', 'dep_chat'].forEach((k) => { this.rankPermissions[r][k] = true; });
        } else if (r >= 3) {
          ['cuff', 'escort'].forEach((k) => { this.rankPermissions[r][k] = true; });
        }
      }
    },

    registerUniform(spec) {
      if (!spec || !spec.id) return;
      this.uniformRegistry = this.uniformRegistry.filter((u) => u.id !== spec.id);
      this.uniformRegistry.push({ id: spec.id, name: spec.name || spec.id });
    },

    registerEpaulettes(spec) {
      if (!spec || !spec.id) return;
      this.epaulettesRegistry = this.epaulettesRegistry.filter((e) => e.id !== spec.id);
      this.epaulettesRegistry.push({ id: spec.id, name: spec.name || spec.id, minRank: spec.minRank || 1 });
    },

    registerFleetCar(spec) {
      if (!spec || !spec.id) return;
      this.fleetRegistry = this.fleetRegistry.filter((c) => c.id !== spec.id);
      this.fleetRegistry.push({ id: spec.id, name: spec.name || spec.id, minRank: Number(spec.minRank) || 1 });
    },

    hasGovPerm(actor, permKey) {
      if (!actor || actor.factionId !== 'gov') return false;
      const r = Math.max(1, Number(actor.factionRank) || 1);
      return Boolean(this.rankPermissions[r]?.[permKey]);
    },

    denySystem() {
      if (window.VLChat) VLChat.addMessage('[Система] Не доступно', '#EF4444');
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-gov-overlay';
      overlay.id = 'vl-gov-overlay';
      overlay.innerHTML =
        '<div class="vl-gov-tablet" id="vl-gov-tablet"></div>' +
        '<div class="vl-gov-submodal" id="vl-gov-submodal"><div class="vl-gov-subcard" id="vl-gov-subcard"></div></div>';
      modalLayer.appendChild(overlay);

      const licOverlay = document.createElement('div');
      licOverlay.className = 'vl-lic-overlay';
      licOverlay.id = 'vl-lic-overlay';
      licOverlay.innerHTML = '<div class="vl-lic-box" id="vl-lic-box"></div>';
      modalLayer.appendChild(licOverlay);

      overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) this.close();
      });
      licOverlay.addEventListener('mousedown', (e) => {
        if (e.target === licOverlay) this.closeLicenseModal();
      });
    },

    open(mode) {
      const p = this.getPlayer();
      if (!p || p.factionId !== 'gov') {
        this.denySystem();
        return;
      }
      if (window.VLChat && VLChat.isOpen) VLChat.close();
      this.isOpen = true;
      this.viewMode = mode || 'main';
      document.getElementById('vl-gov-overlay')?.classList.add('open');
      this.render();
    },

    close() {
      this.isOpen = false;
      this.closeSubModal();
      document.getElementById('vl-gov-overlay')?.classList.remove('open');
    },

    findEntityById(id) {
      const numId = Number(id);
      const p = this.getPlayer();
      if (p && (Number(p.id) || 1) === numId) return p;
      const npcs = window.VLCharacters?.npcs || [];
      return npcs.find((n) => Number(n.id) === numId) || null;
    },

    getGovMembers() {
      const list = [];
      const p = this.getPlayer();
      if (p && p.factionId === 'gov') {
        if (!Number.isFinite(p.id)) p.id = 1;
        list.push(p);
      }
      const npcs = window.VLCharacters?.npcs || [];
      npcs.forEach((n) => {
        if (n && n.factionId === 'gov') list.push(n);
      });
      return list;
    },

    applyRankToMember(member, newRank) {
      if (!member) return;
      const maxR = this.getMaxRank();
      const r = Math.max(1, Math.min(maxR, Number(newRank) || 1));
      member.factionId = 'gov';
      member.factionName = 'Правительство';
      member.factionRank = r;
      member.factionRankTitle = this.ranks[r] || (r + ' ранг');
      if (!member.factionDept) member.factionDept = this.departments[0]?.name || 'Аппарат Губернатора';
      member.badge = 'Правительство';
      member.badgeColor = '#4f46e5';

      const uniId = this.rankUniforms[r] || 'suit';
      if (member === this.getPlayer() && window.VLOutfits) {
        VLOutfits.applyPresetToPlayer(uniId);
        member.statusBadge = 'Правительство';
        member.statusBadgeColor = '#4f46e5';
      } else if (window.VLOutfits && VLOutfits.presets[uniId]) {
        member.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[uniId]));
      }
    },

    hireIntoGov(target) {
      if (!target) return;
      if (!target.civilianAppearance && target.appearance) {
        target.civilianAppearance = JSON.parse(JSON.stringify(target.appearance));
      }
      target.factionWarns = 0;
      target.factionTag = '';
      target.factionDept = this.departments[0]?.name || 'Аппарат Губернатора';
      this.applyRankToMember(target, 1);

      if (window.VLDocuments) {
        const docs = VLDocuments.ensureEntityDocs(target);
        docs.worklog.records.unshift({
          org: 'Правительство',
          rank: this.ranks[1] || 'Стажёр',
          hireDate: this.getNowDateTimeStr().split(' ')[0],
          fireDate: null,
          duration: '1 дн.',
          reason: null,
        });
      }
    },

    dismissFromGov(target, reason) {
      if (!target) return;
      if (window.VLFactionSystem && typeof VLFactionSystem.dismissMember === 'function') {
        VLFactionSystem.dismissMember(target, reason || 'Уволен');
      } else {
        target.factionId = null;
        target.factionName = null;
        target.factionRank = 0;
        target.badge = 'Гражданин';
        target.badgeColor = '#475569';
      }
      target.factionTag = '';
      if (target === this.getPlayer() && window.VLOutfits) {
        VLOutfits.applyPresetToPlayer('start');
      } else if (target.civilianAppearance) {
        target.appearance = JSON.parse(JSON.stringify(target.civilianAppearance));
      }
    },

    getNowDateTimeStr() {
      if (window.VLTime) {
        const st = VLTime.getState();
        return st.dateStr + ' ' + st.timeStr;
      }
      return '01.01.2027 12:00';
    },

    respawnAllGovVehicles() {
      if (!window.VLVehicleManager || !Array.isArray(VLVehicleManager.spawnedVehicles)) return;
      const toRemove = VLVehicleManager.spawnedVehicles
        .filter((v) => v.category === 'government' || String(v.uid || '').startsWith('gov_'))
        .map((v) => v.uid);

      toRemove.forEach((uid) => VLVehicleManager.despawnVehicleByUid(uid));
      if (window.VLChat) {
        VLChat.addMessage('[Правительство] Весь служебный транспорт фракции удалён с карты (' + toRemove.length + ' ТС).', '#38BDF8');
      }
    },

    registerUniversalSetfrac() {
      const reg = () => {
        if (!window.VLCommands || typeof VLCommands.register !== 'function') {
          setTimeout(reg, 60);
          return;
        }
        VLCommands.register('/setfrac', '[ID] [фракция|0] [ранг]', 'Назначить игрока или бота во фракцию', (args, chat) => {
          if (args.length < 2) {
            return chat.addMessage('[Система] Использование: /setfrac [ID] [фракция|0] [ранг]', '#FBBF24');
          }
          const target = this.findEntityById(args[0]);
          if (!target) {
            return chat.addMessage('[Система] Персонаж с ID ' + args[0] + ' не найден.', '#EF4444');
          }

          const tName = this.getEntityName(target);
          const key = String(args[1] || '').toLowerCase();
          if (key === '0' || key === 'none' || key === 'гражданин') {
            this.dismissFromGov(target, 'Снят администратором');
            return chat.addMessage('[Система] ' + tName + ' [ID ' + (target.id || 1) + '] переведён в гражданские.', '#94A3B8');
          }

          if (key === 'gov' || key === 'правительство') {
            const maxR = this.getMaxRank();
            const r = Math.max(1, Math.min(maxR, Number(args[2]) || 1));
            if (!target.civilianAppearance && target.appearance) {
              target.civilianAppearance = JSON.parse(JSON.stringify(target.appearance));
            }
            target.factionWarns = 0;
            target.factionTag = target.factionTag || '';
            this.applyRankToMember(target, r);
            if (this.isOpen) this.render();
            return chat.addMessage('[Система] ' + tName + ' [ID ' + (target.id || 1) + '] назначен в Правительство на ' + r + ' ранг (' + this.ranks[r] + ').', '#38BDF8');
          }

          const cat = window.VL_FACTION_CATALOG?.[key];
          if (!cat) {
            return chat.addMessage('[Система] Неизвестная фракция. Доступно: 0, gov, mvd, dps, smp, fsb, army, fsin, trk', '#EF4444');
          }

          const r = Math.max(1, Math.min(10, Number(args[2]) || 1));
          if (!target.civilianAppearance && target.appearance) {
            target.civilianAppearance = JSON.parse(JSON.stringify(target.appearance));
          }
          target.factionId = cat.id;
          target.factionName = cat.name;
          target.factionRank = r;
          target.factionRankTitle = cat.ranks[r] || (r + ' ранг');
          target.factionDept = cat.defaultDept;
          target.badge = cat.name;
          target.badgeColor = cat.badgeColor;

          if (target === this.getPlayer() && window.VLOutfits) {
            VLOutfits.applyPresetToPlayer(cat.uniform);
            target.statusBadge = cat.name;
            target.statusBadgeColor = cat.badgeColor;
          } else if (window.VLOutfits && VLOutfits.presets[cat.uniform]) {
            target.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[cat.uniform]));
          }

          chat.addMessage('[Система] ' + tName + ' [ID ' + (target.id || 1) + '] назначен во фракцию «' + cat.name + '» на ' + r + ' ранг.', '#38BDF8');
        });
      };
      reg();
    },

    hookChatChannelsAndGovWave() {
      const canUseChannel = (chId) => {
        const p = this.getPlayer();
        if (!p || !p.factionId) return false;
        if (p.factionId === 'gov') {
          if (chId === 'dep') return this.hasGovPerm(p, 'dep_chat');
          if (chId === 'gov') return this.hasGovPerm(p, 'gov_wave');
          if (chId === 'radio') return true;
        }
        return true;
      };

      const styleLastGovMessage = (rawText) => {
        const log = document.getElementById('vl-chat-log');
        if (!log || !log.lastElementChild) return;
        const row = log.lastElementChild;
        row.style.color = '#1e40af';
        row.style.fontWeight = '900';
        const span = row.querySelector('span:last-child');
        if (span) span.textContent = rawText;
      };

      const setupHooks = () => {
        if (!window.VLChat) {
          setTimeout(setupHooks, 60);
          return;
        }

        if (!VLChat.renderChannelButtons._govLockedHook) {
          const origRenderBtns = VLChat.renderChannelButtons.bind(VLChat);
          VLChat.renderChannelButtons = function () {
            origRenderBtns();
            const box = document.getElementById('vl-chat-channels');
            if (!box) return;
            const labelMap = { 'ДЕПАРТАМЕНТ': 'dep', 'ГОСВОЛНА': 'gov', 'РАЦИЯ': 'radio' };
            box.querySelectorAll('.vl-chan-pill').forEach((btn) => {
              const chId = labelMap[btn.textContent.trim().toUpperCase()];
              if (chId && !canUseChannel(chId)) {
                btn.classList.add('locked');
                btn.onclick = (e) => {
                  e.preventDefault();
                  e.stopImmediatePropagation();
                  VLGovFaction.denySystem();
                };
              }
            });
          };
          VLChat.renderChannelButtons._govLockedHook = true;
          VLChat.renderChannelButtons();
        }

        if (!VLChat.selectChannel._govSelHook) {
          const origSelect = VLChat.selectChannel.bind(VLChat);
          VLChat.selectChannel = function (channelId) {
            if (['radio', 'dep', 'gov'].includes(channelId) && !canUseChannel(channelId)) {
              VLGovFaction.denySystem();
              return;
            }
            origSelect(channelId);
          };
          VLChat.selectChannel._govSelHook = true;
        }

        if (!VLChat.submitMessage._govWaveHook) {
          const origSubmit = VLChat.submitMessage.bind(VLChat);
          VLChat.submitMessage = function () {
            const inp = document.getElementById('vl-chat-input');
            const raw = (inp?.value || '').trim();
            if (!raw) return origSubmit();

            if (raw === '/d' || raw.startsWith('/d ')) {
              if (!canUseChannel('dep')) {
                inp.value = '';
                this.close();
                return VLGovFaction.denySystem();
              }
            }
            if (raw === '/r' || raw.startsWith('/r ')) {
              if (!canUseChannel('radio')) {
                inp.value = '';
                this.close();
                return VLGovFaction.denySystem();
              }
            }
            if (raw === '/gov' || raw.startsWith('/gov ')) {
              if (!canUseChannel('gov')) {
                inp.value = '';
                this.close();
                return VLGovFaction.denySystem();
              }
              const msg = raw.slice(5).trim();
              inp.value = '';
              this.close();
              if (msg) {
                this.addMessage(msg, '#1e40af');
                styleLastGovMessage(msg);
              }
              return;
            }
            if (!raw.startsWith('/') && this.activeChannel === 'gov') {
              if (!canUseChannel('gov')) {
                inp.value = '';
                this.close();
                return VLGovFaction.denySystem();
              }
              inp.value = '';
              this.close();
              this.addMessage(raw, '#1e40af');
              styleLastGovMessage(raw);
              return;
            }

            origSubmit();
          };
          VLChat.submitMessage._govWaveHook = true;
        }
      };

      setupHooks();
    },

    hookRadialAndInteractions() {
      const setupRadial = () => {
        if (!window.VLRadial || typeof VLRadial.getFactionInteractMenu !== 'function') {
          setTimeout(setupRadial, 60);
          return;
        }

        if (!VLRadial.getFactionInteractMenu._govHooked) {
          const origInteract = VLRadial.getFactionInteractMenu.bind(VLRadial);
          VLRadial.getFactionInteractMenu = function (target) {
            const p = VLGovFaction.getPlayer();
            if (!p || p.factionId !== 'gov') return origInteract(target);

            const tName = VLGovFaction.getEntityName(target);
            const pName = VLGovFaction.getEntityName(p);

            const guard = (permKey, fn) => {
              if (!VLGovFaction.hasGovPerm(p, permKey)) {
                VLGovFaction.denySystem();
                this.clearTargetHighlight();
                return;
              }
              fn();
              this.clearTargetHighlight();
            };

            const isCuffed = VLGovFaction.cuffedEntities.has(target);
            const isEscorted = VLGovFaction.escortingTarget === target;

            return {
              id: 'gov_faction_interact',
              category: 'ПРАВИТЕЛЬСТВО',
              defaultTitle: tName,
              items: [
                {
                  id: 'gov_cuff',
                  label: isCuffed ? 'Снять наручники' : 'Надеть наручники',
                  color: '#3B82F6',
                  icon: 'faction',
                  action: () => guard('cuff', () => {
                    if (VLGovFaction.cuffedEntities.has(target)) {
                      VLGovFaction.cuffedEntities.delete(target);
                      if (VLGovFaction.escortingTarget === target) VLGovFaction.escortingTarget = null;
                      target.aiHold = false;
                      if (window.VLChat) VLChat.addMessage('* ' + pName + ' снял наручники с ' + tName + '.', '#E09EFF');
                    } else {
                      VLGovFaction.cuffedEntities.add(target);
                      target.aiHold = true;
                      target.isMoving = false;
                      if (window.VLChat) VLChat.addMessage('* ' + pName + ' надел наручники на ' + tName + '.', '#E09EFF');
                    }
                  }),
                },
                {
                  id: 'gov_escort',
                  label: isEscorted ? 'Отпустить' : 'Вести за собой',
                  color: '#0EA5E9',
                  icon: 'interact',
                  action: () => guard('escort', () => {
                    if (VLGovFaction.escortingTarget === target) {
                      VLGovFaction.escortingTarget = null;
                      if (window.VLChat) VLChat.addMessage('* ' + pName + ' перестал вести за собой ' + tName + '.', '#E09EFF');
                    } else {
                      VLGovFaction.escortingTarget = target;
                      target.aiHold = true;
                      if (window.VLChat) VLChat.addMessage('* ' + pName + ' взял под конвой и ведёт за собой ' + tName + '.', '#E09EFF');
                    }
                  }),
                },
                {
                  id: 'gov_give_lic',
                  label: 'Выдать лицензии',
                  color: '#22C55E',
                  icon: 'licenses',
                  action: () => guard('give_lic', () => {
                    VLGovFaction.openLicenseModal(target, 'give');
                  }),
                },
                {
                  id: 'gov_take_lic',
                  label: 'Изымать лицензии',
                  color: '#F59E0B',
                  icon: 'licenses',
                  action: () => guard('take_lic', () => {
                    VLGovFaction.openLicenseModal(target, 'take');
                  }),
                },
                {
                  id: 'gov_give_wanted',
                  label: 'Выдать розыск',
                  color: '#DC2626',
                  icon: 'warn_add',
                  action: () => guard('give_wanted', () => {
                    VLGovFaction.openDirectWantedModal(target);
                  }),
                },
                {
                  id: 'gov_clear_wanted',
                  label: 'Снять розыск',
                  color: '#10B981',
                  icon: 'warn_del',
                  action: () => guard('clear_wanted', () => {
                    target.wanted = 0;
                    VLGovFaction.wantedList = VLGovFaction.wantedList.filter((w) => Number(w.targetId) !== Number(target.id));
                    if (window.VLChat) VLChat.addMessage('[Правительство] Вы сняли розыск с гражданина ' + tName + ' [ID ' + target.id + '].', '#4ADE80');
                  }),
                },
                {
                  id: 'gov_dismiss_other',
                  label: 'Уволить из гос. орг.',
                  color: '#EF4444',
                  icon: 'dismiss',
                  action: () => guard('dismiss_other', () => {
                    if (!target.factionId || target.factionId === 'gov') {
                      if (window.VLChat) VLChat.addMessage('[Система] Гражданин не состоит в другой государственной организации.', '#EF4444');
                      return;
                    }
                    const oldOrg = target.factionName || 'организации';
                    VLGovFaction.dismissFromGov(target, 'Уволен Правительством РФ');
                    if (window.VLChat) VLChat.addMessage('[Правительство] Вы уволили ' + tName + ' из «' + oldOrg + '».', '#F87171');
                  }),
                },
              ],
            };
          };
          VLRadial.getFactionInteractMenu._govHooked = true;
        }

        if (!VLRadial.getFactionHRMenu._govHooked) {
          const origHR = VLRadial.getFactionHRMenu.bind(VLRadial);
          VLRadial.getFactionHRMenu = function (target) {
            const p = VLGovFaction.getPlayer();
            if (!p || p.factionId !== 'gov') return origHR(target);

            const tName = VLGovFaction.getEntityName(target);
            const guard = (permKey, fn) => {
              if (!VLGovFaction.hasGovPerm(p, permKey)) {
                VLGovFaction.denySystem();
                this.clearTargetHighlight();
                return;
              }
              fn();
              this.clearTargetHighlight();
            };

            if (target.factionId !== 'gov') {
              return {
                id: 'gov_hr_invite',
                category: 'КАДРЫ ПРАВИТЕЛЬСТВА',
                defaultTitle: tName,
                items: [
                  {
                    id: 'gov_invite',
                    label: 'Принять',
                    color: '#10B981',
                    icon: 'invite',
                    action: () => guard('invite', () => {
                      if (target.factionId) {
                        if (window.VLChat) VLChat.addMessage('[Система] Гражданин уже состоит в другой организации.', '#EF4444');
                        return;
                      }
                      VLGovFaction.hireIntoGov(target);
                      if (window.VLChat) VLChat.addMessage('[Правительство] Вы приняли ' + tName + ' на 1 ранг (' + VLGovFaction.ranks[1] + '). Форма выдана.', '#34D399');
                    }),
                  },
                ],
              };
            }

            return {
              id: 'gov_hr_manage',
              category: 'КАДРЫ ПРАВИТЕЛЬСТВА',
              defaultTitle: tName + ' [' + (target.factionRank || 1) + ']',
              items: [
                {
                  id: 'gov_promote',
                  label: 'Повысить',
                  color: '#3B82F6',
                  icon: 'promote',
                  action: () => guard('promote', () => {
                    const maxR = VLGovFaction.getMaxRank();
                    const nextR = Math.min(maxR, (Number(target.factionRank) || 1) + 1);
                    VLGovFaction.applyRankToMember(target, nextR);
                    if (window.VLChat) VLChat.addMessage('[Правительство] ' + tName + ' повышен до ранга: ' + VLGovFaction.ranks[nextR] + ' [' + nextR + '].', '#60A5FA');
                  }),
                },
                {
                  id: 'gov_demote',
                  label: 'Понизить',
                  color: '#F97316',
                  icon: 'demote',
                  action: () => guard('demote', () => {
                    const nextR = Math.max(1, (Number(target.factionRank) || 1) - 1);
                    VLGovFaction.applyRankToMember(target, nextR);
                    if (window.VLChat) VLChat.addMessage('[Правительство] ' + tName + ' понижен до ранга: ' + VLGovFaction.ranks[nextR] + ' [' + nextR + '].', '#FB923C');
                  }),
                },
                {
                  id: 'gov_warn_add',
                  label: 'Выдать выговор',
                  color: '#F59E0B',
                  icon: 'warn_add',
                  action: () => guard('warn_give', () => {
                    target.factionWarns = (Number(target.factionWarns) || 0) + 1;
                    if (target.factionWarns >= 3) {
                      VLGovFaction.dismissFromGov(target, '3/3 выговоров');
                    } else if (window.VLChat) {
                      VLChat.addMessage('[Правительство] Сотруднику ' + tName + ' выдан выговор (' + target.factionWarns + '/3).', '#FBBF24');
                    }
                  }),
                },
                {
                  id: 'gov_warn_del',
                  label: 'Снять выговор',
                  color: '#22C55E',
                  icon: 'warn_del',
                  action: () => guard('warn_remove', () => {
                    target.factionWarns = Math.max(0, (Number(target.factionWarns) || 0) - 1);
                    if (window.VLChat) VLChat.addMessage('[Правительство] С сотрудника ' + tName + ' снят выговор (' + target.factionWarns + '/3).', '#34D399');
                  }),
                },
                {
                  id: 'gov_dept',
                  label: 'Сменить отдел',
                  color: '#8B5CF6',
                  icon: 'dept',
                  action: () => guard('change_dept', () => {
                    VLGovFaction.openDepartmentPickerModal(target);
                  }),
                },
                {
                  id: 'gov_uni',
                  label: 'Сменить форму',
                  color: '#06B6D4',
                  icon: 'uniform',
                  action: () => guard('change_uniform', () => {
                    VLGovFaction.openUniformPickerModal(target);
                  }),
                },
                {
                  id: 'gov_ep',
                  label: 'Сменить погоны',
                  color: '#EAB308',
                  icon: 'epaulettes',
                  action: () => guard('change_epaulettes', () => {
                    VLGovFaction.openEpaulettesPickerModal(target);
                  }),
                },
                {
                  id: 'gov_dismiss',
                  label: 'Уволить',
                  color: '#EF4444',
                  icon: 'dismiss',
                  action: () => guard('dismiss', () => {
                    VLGovFaction.dismissFromGov(target, 'Уволен руководителем');
                  }),
                },
              ],
            };
          };
          VLRadial.getFactionHRMenu._govHooked = true;
        }
      };

      setupRadial();
    },

    bindFrameEscortLoop() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        VLBus.on('render:frame', ({ dt }) => {
          const t = this.escortingTarget;
          const p = this.getPlayer();
          if (!t || !p) return;
          const dx = p.x - (t.x || 0);
          const dy = p.y - (t.y || 0);
          const dist = Math.hypot(dx, dy);
          if (dist > 34) {
            const step = Math.min(0.05, dt || 0.016);
            t.x += (dx / dist) * 115 * step;
            t.y += (dy / dist) * 115 * step;
            t.isMoving = true;
            t.walkPhase = (t.walkPhase || 0) + step * 9;
            t.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
          } else {
            t.isMoving = false;
          }
        });
      };
      bind();
    },

    openLicenseModal(target, mode) {
      if (!target) return;
      this.licModalOpen = true;
      this.licModalMode = mode === 'take' ? 'take' : 'give';
      this.licTargetEntity = target;
      this.licSelectedKey = LICENSE_CATALOG[0].key;
      document.getElementById('vl-lic-overlay')?.classList.add('open');
      this.renderLicenseModal();
    },

    closeLicenseModal() {
      this.licModalOpen = false;
      this.licTargetEntity = null;
      document.getElementById('vl-lic-overlay')?.classList.remove('open');
    },

    renderLicenseModal() {
      const box = document.getElementById('vl-lic-box');
      const target = this.licTargetEntity;
      if (!box || !target) return;

      const tName = this.getEntityName(target);
      const isTake = this.licModalMode === 'take';
      const docs = window.VLDocuments ? VLDocuments.ensureEntityDocs(target) : null;
      const licMap = docs?.licenses || {};

      const rowsHtml = LICENSE_CATALOG.map((item) => {
        const isSel = item.key === this.licSelectedKey;
        const hasIt = Boolean(licMap[item.key]);
        const rightText = isTake ? (hasIt ? 'ИМЕЕТСЯ' : 'ОТСУТСТВУЕТ') : item.priceText;
        return (
          '<div class="vl-lic-row ' + (isSel ? 'active' : '') + '" data-lic-pick="' + item.key + '">' +
            '<span>' + item.label + '</span>' +
            '<span class="vl-lic-price">' + rightText + '</span>' +
          '</div>'
        );
      }).join('');

      box.innerHTML =
        '<div class="vl-lic-title">' + (isTake ? 'ИЗЪЯТИЕ ЛИЦЕНЗИЙ' : 'ВЫДАЧА ЛИЦЕНЗИЙ') + '</div>' +
        '<div style="font-size:11px; color:#cbd5e1; margin-top:-6px;">Гражданин: <strong>' + tName + ' [ID ' + target.id + ']</strong></div>' +
        '<div class="vl-lic-list">' + rowsHtml + '</div>' +
        '<div class="vl-lic-btns">' +
          '<button type="button" class="vl-lic-act-btn ' + (isTake ? 'take' : 'give') + '" id="vl-lic-confirm">' + (isTake ? 'ИЗЪЯТЬ' : 'ВЫДАТЬ') + '</button>' +
          '<button type="button" class="vl-lic-act-btn close" id="vl-lic-close">ЗАКРЫТЬ</button>' +
        '</div>';

      box.querySelectorAll('[data-lic-pick]').forEach((row) => {
        row.onclick = () => {
          this.licSelectedKey = row.dataset.licPick;
          this.renderLicenseModal();
        };
      });

      document.getElementById('vl-lic-close').onclick = () => this.closeLicenseModal();

      document.getElementById('vl-lic-confirm').onclick = () => {
        const spec = LICENSE_CATALOG.find((c) => c.key === this.licSelectedKey);
        if (!spec || !docs) return;
        const pName = this.getEntityName(this.getPlayer());

        if (isTake) {
          if (!docs.licenses[spec.key]) {
            if (window.VLChat) VLChat.addMessage('[Система] У гражданина отсутствует данная лицензия.', '#EF4444');
            return;
          }
          docs.licenses[spec.key] = null;
          if (window.VLChat) VLChat.addMessage('* ' + pName + ' изъял у ' + tName + ' документ: ' + spec.label.replace(/^\d+\.\s*/, '') + '.', '#F87171');
        } else {
          const today = this.getNowDateTimeStr().split(' ')[0];
          docs.licenses[spec.key] = today;
          if (window.VLChat) VLChat.addMessage('* ' + pName + ' оформил и выдал ' + tName + ': ' + spec.label.replace(/^\d+\.\s*/, '') + '.', '#4ADE80');
        }
        this.renderLicenseModal();
      };
    },
    openDirectWantedModal(target) {
      if (!target) return;
      const tName = this.getEntityName(target);
      this.openSubModal(
        '<div style="font-size:15px; font-weight:900; color:#ffffff;">ВЫДАТЬ РОЗЫСК: ' + tName.toUpperCase() + ' [ID ' + target.id + ']</div>' +
        '<input type="text" class="vl-gov-input" id="vl-dw-reason" placeholder="Причина объявления в розыск..." />' +
        '<div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">' +
          '<span style="font-size:12px; font-weight:800; color:#cbd5e1;">Уровень розыска (1–10):</span>' +
          '<input type="number" class="vl-gov-input" id="vl-dw-lvl" min="1" max="10" value="3" style="width:90px;" />' +
        '</div>' +
        '<div style="display:flex; gap:8px;">' +
          '<button type="button" class="vl-gov-btn red" id="vl-dw-ok" style="flex:1;">ОБЪЯВИТЬ В РОЗЫСК</button>' +
          '<button type="button" class="vl-gov-btn slate" id="vl-dw-cancel" style="flex:1;">ОТМЕНА</button>' +
        '</div>'
      );
      document.getElementById('vl-dw-cancel').onclick = () => this.closeSubModal();
      document.getElementById('vl-dw-ok').onclick = () => {
        const reason = (document.getElementById('vl-dw-reason').value || '').trim();
        const level = Math.max(1, Math.min(10, Number(document.getElementById('vl-dw-lvl').value) || 1));
        if (!reason) return;
        target.wanted = level;
        this.wantedList = this.wantedList.filter((w) => Number(w.targetId) !== Number(target.id));
        this.wantedList.unshift({
          name: tName,
          targetId: Number(target.id) || 1,
          reason,
          level,
          updatedAt: this.getNowDateTimeStr(),
        });
        if (window.VLChat) {
          VLChat.addMessage('[Правительство] Гражданин ' + tName + ' [ID ' + target.id + '] объявлен в розыск (' + level + '/10). Причина: ' + reason, '#F87171');
        }
        this.closeSubModal();
      };
    },

    render() {
      const tablet = document.getElementById('vl-gov-tablet');
      if (!tablet) return;
      if (this.viewMode === 'leader') {
        this.renderLeaderTablet(tablet);
      } else {
        this.renderMainTablet(tablet);
      }
    },

    getFilteredMembers() {
      const list = this.getGovMembers();
      const q = this.searchQuery.trim().toLowerCase();
      return list.filter((m) => {
        const mName = this.getEntityName(m).toLowerCase();
        if (q && !mName.includes(q) && String(m.id) !== q) return false;
        if (this.filterRank !== 'all' && Number(m.factionRank) !== Number(this.filterRank)) return false;
        if (this.filterDept !== 'all' && (m.factionDept || '') !== this.filterDept) return false;
        if (this.filterTag !== 'all' && (m.factionTag || 'Без тэга') !== this.filterTag) return false;
        return true;
      });
    },

    renderMainTablet(tablet) {
      const p = this.getPlayer();
      const members = this.getFilteredMembers();
      if (!this.selectedMemberId && members.length) {
        this.selectedMemberId = members[0].id;
      }
      const selected = members.find((m) => Number(m.id) === Number(this.selectedMemberId)) || members[0] || null;
      if (selected) this.selectedMemberId = selected.id;

      const allMembers = this.getGovMembers();
      const uniqueTags = Array.from(new Set(allMembers.map((m) => m.factionTag || 'Без тэга')));
      const rankOpts = Object.keys(this.ranks)
        .sort((a, b) => Number(a) - Number(b))
        .map((r) => '<option value="' + r + '" ' + (String(this.filterRank) === String(r) ? 'selected' : '') + '>По рангу: ' + r + ' (' + this.ranks[r] + ')</option>')
        .join('');
      const deptOpts = this.departments
        .map((d) => '<option value="' + d.name + '" ' + (this.filterDept === d.name ? 'selected' : '') + '>По отделу: ' + d.name + '</option>')
        .join('');
      const tagOpts = uniqueTags
        .map((t) => '<option value="' + t + '" ' + (this.filterTag === t ? 'selected' : '') + '>По тэгу: ' + t + '</option>')
        .join('');

      const rowsHtml = members.length
        ? members.map((m) => {
            const isSel = selected && Number(m.id) === Number(selected.id);
            const mName = this.getEntityName(m);
            const rNum = Number(m.factionRank) || 1;
            const rTitle = this.ranks[rNum] || m.factionRankTitle || (rNum + ' ранг');
            const dept = m.factionDept || this.departments[0]?.name || 'Аппарат Губернатора';
            const warns = (Number(m.factionWarns) || 0) + '/3';
            const tag = m.factionTag || 'Без тэга';
            return (
              '<div class="vl-gov-trow ' + (isSel ? 'selected' : '') + '" data-gov-row="' + m.id + '">' +
                '<div style="font-weight:800; color:#cbd5e1;">' + m.id + '</div>' +
                '<div>' +
                  '<div style="font-weight:800; color:#ffffff;">' + mName + '</div>' +
                  '<div style="font-size:10.5px; font-weight:700; color:#e06c53; margin-top:1px;">' + rTitle + ' [' + rNum + ']</div>' +
                '</div>' +
                '<div style="font-size:11.5px; color:#e2e8f0; font-weight:600;">' + dept + '</div>' +
                '<div style="font-weight:800; color:' + ((m.factionWarns || 0) > 0 ? '#fca5a5' : '#e2e8f0') + ';">' + warns + '</div>' +
                '<div style="font-size:11.5px; color:#93c5fd; font-weight:700;">' + tag + '</div>' +
              '</div>'
            );
          }).join('')
        : '<div style="padding:28px; text-align:center; color:#cbd5e1; font-size:12px;">Сотрудники по заданному фильтру не найдены.</div>';

      const isLeader = this.isFactionLeader(p);
      const selectedBigName = selected ? this.getEntityName(selected).toUpperCase().replace(/\s+/, '<br/>') : 'НЕТ<br/>ВЫБОРА';

      tablet.innerHTML =
        '<div class="vl-gov-topbar">' +
          '<div class="vl-gov-org-title">ПРАВИТЕЛЬСТВО</div>' +
          '<div class="vl-gov-filters">' +
            '<select class="vl-gov-select" id="vl-gov-flt-rank"><option value="all">По рангу: Все</option>' + rankOpts + '</select>' +
            '<select class="vl-gov-select" id="vl-gov-flt-dept"><option value="all">По отделу: Все</option>' + deptOpts + '</select>' +
            '<select class="vl-gov-select" id="vl-gov-flt-tag"><option value="all">По тэгу: Все</option>' + tagOpts + '</select>' +
          '</div>' +
          '<button type="button" class="vl-gov-close-x" id="vl-gov-close">✕</button>' +
        '</div>' +
        '<div class="vl-gov-main">' +
          '<div class="vl-gov-sidebar">' +
            '<div class="vl-gov-side-card">' +
              '<div style="font-size:12px; font-weight:800; color:#f8fafc;">Склад</div>' +
              '<div style="font-size:15px; font-weight:900; color:' + (this.warehouseOpen ? '#4ade80' : '#ef4444') + ';">' + (this.warehouseOpen ? 'ОТКРЫТ' : 'ЗАКРЫТ') + '</div>' +
              '<div style="display:flex; align-items:center; justify-content:space-between; margin-top:2px;">' +
                '<span style="font-size:9.5px; color:#cbd5e1;">Открыть/закрыть<br/>склад</span>' +
                '<div class="vl-gov-switch ' + (this.warehouseOpen ? 'on' : '') + '" id="vl-gov-wh-toggle"><div class="vl-gov-switch-knob"></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="vl-gov-side-card blue">' +
              '<div style="font-size:15px; font-weight:900; line-height:1.05; color:#ffffff;">СПАВН<br/>АВТО</div>' +
              '<div style="font-size:9.5px; color:#dbeafe;">Удалить с карты все авто фракции</div>' +
              '<button type="button" class="vl-gov-btn slate" id="vl-gov-respawn-btn" style="margin-top:4px;">Заспавнить</button>' +
            '</div>' +
            '<div class="vl-gov-side-card blue">' +
              '<div style="font-size:14px; font-weight:900; line-height:1.1; color:#ffffff;">БАЗА ДАННЫХ<br/>РОЗЫСКА</div>' +
              '<div style="font-size:9.5px; color:#dbeafe;">Активных в розыске: ' + this.wantedList.length + '</div>' +
              '<button type="button" class="vl-gov-btn slate" id="vl-gov-wanted-btn" style="margin-top:4px;">Открыть базу</button>' +
            '</div>' +
            '<div class="vl-gov-side-card leader-box" id="vl-gov-leader-btn" style="margin-top:auto;">' +
              '<div style="font-size:13.5px; font-weight:900; letter-spacing:0.5px; color:#ffffff;">МЕНЮ ЛИДЕРА</div>' +
              '<div style="font-size:9px; color:' + (isLeader ? '#86efac' : '#94a3b8') + ';">' + (isLeader ? 'Доступно (' + this.getMaxRank() + ' ранг)' : 'Только ' + this.getMaxRank() + ' ранг') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="vl-gov-content">' +
            '<div style="display:flex; gap:8px;">' +
              '<input type="text" class="vl-gov-input" id="vl-gov-search" value="' + this.searchQuery + '" placeholder="Введите имя, ранг или ID сотрудника..." style="flex:1; padding:9px 14px;" />' +
            '</div>' +
            '<div class="vl-gov-table-wrap">' +
              '<div class="vl-gov-thead">' +
                '<div>ID</div>' +
                '<div>Имя Фамилия и ранг</div>' +
                '<div>Отдел</div>' +
                '<div>Выговоры</div>' +
                '<div>Тэг</div>' +
              '</div>' +
              '<div class="vl-gov-tbody">' + rowsHtml + '</div>' +
            '</div>' +
            '<div class="vl-gov-bottom-bar">' +
              '<div style="display:flex; flex-direction:column; gap:6px;">' +
                '<button type="button" class="vl-gov-btn outline" id="vl-gov-pick-uniform">Сменить форму</button>' +
                '<button type="button" class="vl-gov-btn outline" id="vl-gov-pick-epaulettes">Сменить погоны</button>' +
              '</div>' +
              '<div style="font-size:14px; font-weight:900; line-height:1.15; color:#ffffff; text-transform:uppercase;">' + selectedBigName + '</div>' +
              '<div class="vl-gov-actions-grid">' +
                '<button type="button" class="vl-gov-btn green" data-act="promote">Повысить ↑</button>' +
                '<button type="button" class="vl-gov-btn green" data-act="warn_remove">Снять выговор</button>' +
                '<button type="button" class="vl-gov-btn purple" data-act="set_tag">Установить тег</button>' +
                '<button type="button" class="vl-gov-btn" data-act="set_dept">Установить отдел</button>' +
                '<button type="button" class="vl-gov-btn orange" data-act="demote">Понизить ↓</button>' +
                '<button type="button" class="vl-gov-btn orange" data-act="warn_give">Выдать выговор</button>' +
                '<button type="button" class="vl-gov-btn purple" data-act="bonus">Выдать премию</button>' +
                '<button type="button" class="vl-gov-btn red" data-act="dismiss">Уволить</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.getElementById('vl-gov-close').onclick = () => this.close();

      document.getElementById('vl-gov-flt-rank').onchange = (e) => { this.filterRank = e.target.value; this.render(); };
      document.getElementById('vl-gov-flt-dept').onchange = (e) => { this.filterDept = e.target.value; this.render(); };
      document.getElementById('vl-gov-flt-tag').onchange = (e) => { this.filterTag = e.target.value; this.render(); };
      const sInp = document.getElementById('vl-gov-search');
      sInp.oninput = (e) => {
        this.searchQuery = e.target.value;
        this.render();
        const re = document.getElementById('vl-gov-search');
        if (re) { re.focus(); re.setSelectionRange(this.searchQuery.length, this.searchQuery.length); }
      };

      tablet.querySelectorAll('[data-gov-row]').forEach((row) => {
        row.onclick = () => {
          this.selectedMemberId = Number(row.dataset.govRow);
          this.render();
        };
      });

      document.getElementById('vl-gov-wh-toggle').onclick = () => {
        if (!this.hasGovPerm(p, 'warehouse')) return this.denySystem();
        this.warehouseOpen = !this.warehouseOpen;
        if (window.VLChat) VLChat.addMessage('[Правительство] Склад организации теперь ' + (this.warehouseOpen ? 'ОТКРЫТ' : 'ЗАКРЫТ') + '.', '#38BDF8');
        this.render();
      };

      document.getElementById('vl-gov-respawn-btn').onclick = () => {
        if (!this.hasGovPerm(p, 'respawn_cars')) return this.denySystem();
        this.respawnAllGovVehicles();
      };

      document.getElementById('vl-gov-wanted-btn').onclick = () => this.openWantedModal();

      document.getElementById('vl-gov-leader-btn').onclick = () => {
        if (!this.isFactionLeader(p)) return this.denySystem();
        this.viewMode = 'leader';
        this.leaderSelectedRank = 1;
        this.render();
      };

      document.getElementById('vl-gov-pick-uniform').onclick = () => {
        if (!this.hasGovPerm(p, 'change_uniform')) return this.denySystem();
        this.openUniformPickerModal(selected || p);
      };

      document.getElementById('vl-gov-pick-epaulettes').onclick = () => {
        if (!this.hasGovPerm(p, 'change_epaulettes')) return this.denySystem();
        this.openEpaulettesPickerModal(selected || p);
      };

      tablet.querySelectorAll('[data-act]').forEach((btn) => {
        btn.onclick = () => {
          if (!selected) return;
          const sName = this.getEntityName(selected);
          const act = btn.dataset.act;
          if (act === 'promote') {
            if (!this.hasGovPerm(p, 'promote')) return this.denySystem();
            const maxR = this.getMaxRank();
            const nextR = Math.min(maxR, (Number(selected.factionRank) || 1) + 1);
            this.applyRankToMember(selected, nextR);
            if (window.VLChat) VLChat.addMessage('[Правительство] ' + sName + ' повышен до ранга: ' + this.ranks[nextR] + ' [' + nextR + '].', '#4ADE80');
            this.render();
          } else if (act === 'demote') {
            if (!this.hasGovPerm(p, 'demote')) return this.denySystem();
            const nextR = Math.max(1, (Number(selected.factionRank) || 1) - 1);
            this.applyRankToMember(selected, nextR);
            if (window.VLChat) VLChat.addMessage('[Правительство] ' + sName + ' понижен до ранга: ' + this.ranks[nextR] + ' [' + nextR + '].', '#FBBF24');
            this.render();
          } else if (act === 'warn_give') {
            if (!this.hasGovPerm(p, 'warn_give')) return this.denySystem();
            selected.factionWarns = (Number(selected.factionWarns) || 0) + 1;
            if (selected.factionWarns >= 3) {
              this.dismissFromGov(selected, '3/3 выговоров');
            } else if (window.VLChat) {
              VLChat.addMessage('[Правительство] Сотруднику ' + sName + ' выдан выговор (' + selected.factionWarns + '/3).', '#FBBF24');
            }
            this.render();
          } else if (act === 'warn_remove') {
            if (!this.hasGovPerm(p, 'warn_remove')) return this.denySystem();
            selected.factionWarns = Math.max(0, (Number(selected.factionWarns) || 0) - 1);
            if (window.VLChat) VLChat.addMessage('[Правительство] С сотрудника ' + sName + ' снят выговор (' + selected.factionWarns + '/3).', '#4ADE80');
            this.render();
          } else if (act === 'set_dept') {
            if (!this.hasGovPerm(p, 'change_dept')) return this.denySystem();
            this.openDepartmentPickerModal(selected);
          } else if (act === 'set_tag') {
            if (!this.hasGovPerm(p, 'change_tag')) return this.denySystem();
            this.openTagEditorModal(selected);
          } else if (act === 'bonus') {
            if (!this.hasGovPerm(p, 'bonus')) return this.denySystem();
            this.openBonusModal(selected);
          } else if (act === 'dismiss') {
            if (!this.hasGovPerm(p, 'dismiss')) return this.denySystem();
            this.dismissFromGov(selected, 'Уволен из организации');
            this.render();
          }
        };
      });
    },

    // Перемещение ранга выше/ниже с пересчётом номеров и сохранением прав каждого ранга
    moveRankOrder(fromRank, toRank) {
      const rankNums = Object.keys(this.ranks).map(Number).sort((a, b) => a - b);
      const fromIdx = rankNums.indexOf(Number(fromRank));
      const toIdx = rankNums.indexOf(Number(toRank));
      if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;

      const entries = rankNums.map((r) => ({
        oldNum: r,
        title: this.ranks[r],
        perms: this.rankPermissions[r] || {},
        uni: this.rankUniforms[r] || 'suit',
      }));

      const [moved] = entries.splice(fromIdx, 1);
      entries.splice(toIdx, 0, moved);

      const newRanks = {};
      const newPerms = {};
      const newUnis = {};
      const oldToNew = {};

      entries.forEach((item, idx) => {
        const newNum = idx + 1;
        newRanks[newNum] = item.title;
        newPerms[newNum] = item.perms;
        newUnis[newNum] = item.uni;
        oldToNew[item.oldNum] = newNum;
      });

      this.ranks = newRanks;
      this.rankPermissions = newPerms;
      this.rankUniforms = newUnis;

      this.getGovMembers().forEach((m) => {
        const mapped = oldToNew[Number(m.factionRank)] || 1;
        this.applyRankToMember(m, mapped);
      });
    },

    deleteRankAndReindex(targetRank) {
      const rankNums = Object.keys(this.ranks).map(Number).sort((a, b) => a - b);
      if (rankNums.length <= 1) return;

      const entries = rankNums
        .filter((r) => r !== Number(targetRank))
        .map((r) => ({
          oldNum: r,
          title: this.ranks[r],
          perms: this.rankPermissions[r] || {},
          uni: this.rankUniforms[r] || 'suit',
        }));

      const newRanks = {};
      const newPerms = {};
      const newUnis = {};
      const oldToNew = {};

      entries.forEach((item, idx) => {
        const newNum = idx + 1;
        newRanks[newNum] = item.title;
        newPerms[newNum] = item.perms;
        newUnis[newNum] = item.uni;
        oldToNew[item.oldNum] = newNum;
      });

      this.ranks = newRanks;
      this.rankPermissions = newPerms;
      this.rankUniforms = newUnis;

      const newMax = this.getMaxRank();
      this.getGovMembers().forEach((m) => {
        const cur = Number(m.factionRank) || 1;
        const nextR = oldToNew[cur] || Math.min(newMax, Math.max(1, cur - 1));
        this.applyRankToMember(m, nextR);
      });
    },

    renderLeaderTablet(tablet) {
      const tabsDef = [
        { id: 'basic', title: 'Основные права', sub: 'Настройка возможностей по рангам' },
        { id: 'faction', title: 'Фракционные права', sub: 'Доступ к командам, рации и кадрам' },
        { id: 'vehicles', title: 'Автомобили', sub: 'Настройка доступа к транспорту' },
        { id: 'ranks', title: 'Ранги', sub: 'Добавление, порядок и удаление' },
        { id: 'uniforms', title: 'Форма', sub: 'Одежда для каждого ранга' },
        { id: 'departments', title: 'Отделы', sub: 'Управление отделами фракции' },
      ];

      const tabsHtml = tabsDef.map((t) =>
        '<button type="button" class="vl-gov-ltab ' + (this.leaderTab === t.id ? 'active' : '') + '" data-ltab="' + t.id + '">' +
          '<div style="font-size:12.5px; font-weight:800;">' + t.title + '</div>' +
          '<div style="font-size:9.5px; opacity:0.75; margin-top:2px;">' + t.sub + '</div>' +
        '</button>'
      ).join('');

      const rankNums = Object.keys(this.ranks).map(Number).sort((a, b) => a - b);
      if (!rankNums.includes(this.leaderSelectedRank)) {
        this.leaderSelectedRank = rankNums[0] || 1;
      }

      const rankSelectorHtml =
        '<div style="display:flex; align-items:center; justify-content:space-between; background:rgba(15,14,32,0.85); padding:10px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.14);">' +
          '<span style="font-size:12px; font-weight:800; color:#e2e8f0;">Настройка для ранга:</span>' +
          '<select class="vl-gov-select" id="vl-gov-leader-rank-sel" style="min-width:230px;">' +
            rankNums.map((r) => '<option value="' + r + '" ' + (r === this.leaderSelectedRank ? 'selected' : '') + '>Ранг ' + r + ' — ' + this.ranks[r] + '</option>').join('') +
          '</select>' +
        '</div>';

      let rightBodyHtml = '';

      if (this.leaderTab === 'basic' || this.leaderTab === 'faction') {
        const list = this.leaderTab === 'basic' ? this.basicRightsDef : this.factionRightsDef;
        const r = this.leaderSelectedRank;
        rightBodyHtml =
          rankSelectorHtml +
          '<div class="vl-gov-perm-grid">' +
            list.map((perm) => {
              const enabled = Boolean(this.rankPermissions[r]?.[perm.key]);
              return (
                '<div class="vl-gov-perm-card">' +
                  '<div>' +
                    '<div style="font-size:12px; font-weight:800; color:#ffffff;">' + perm.label + '</div>' +
                    '<div style="font-size:10px; color:#cbd5e1; margin-top:2px;">' + perm.desc + '</div>' +
                  '</div>' +
                  '<div class="vl-gov-switch ' + (enabled ? 'on' : '') + '" data-perm-toggle="' + perm.key + '">' +
                    '<div class="vl-gov-switch-knob"></div>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>';
      } else if (this.leaderTab === 'vehicles') {
        rightBodyHtml = this.fleetRegistry.length
          ? '<div style="display:flex; flex-direction:column; gap:8px; overflow-y:auto;">' +
              this.fleetRegistry.map((car) =>
                '<div class="vl-gov-perm-card">' +
                  '<div style="font-size:12.5px; font-weight:800; color:#fff;">' + car.name + '</div>' +
                  '<select class="vl-gov-select" data-car-rank="' + car.id + '">' +
                    rankNums.map((r) => '<option value="' + r + '" ' + (Number(car.minRank) === r ? 'selected' : '') + '>С ' + r + ' ранга (' + this.ranks[r] + ')</option>').join('') +
                  '</select>' +
                '</div>'
              ).join('') +
            '</div>'
          : '<div class="vl-gov-perm-card" style="justify-content:center; padding:32px; color:#94a3b8; font-size:12px;">Автопарк Правительства пока не загружен. После добавления пакета транспорта здесь появится настройка рангов для каждого авто.</div>';
      } else if (this.leaderTab === 'ranks') {
        rightBodyHtml =
          '<div style="display:flex; gap:8px;">' +
            '<input type="text" class="vl-gov-input" id="vl-new-rank-name" placeholder="Название нового ранга..." style="flex:1;" />' +
            '<button type="button" class="vl-gov-btn green" id="vl-add-rank-btn">+ Добавить ранг</button>' +
          '</div>' +
          '<div style="font-size:10.5px; color:#94a3b8;">Перетаскивайте ранги мышью за значок ☰ или меняйте порядок стрелками ↑ / ↓</div>' +
          '<div style="display:flex; flex-direction:column; gap:6px; overflow-y:auto;" id="vl-ranks-sort-list">' +
            rankNums.map((r, idx) =>
              '<div class="vl-gov-rank-row" draggable="true" data-rank-item="' + r + '">' +
                '<span style="color:#94a3b8; font-weight:900; padding:0 4px;">☰</span>' +
                '<span style="font-weight:900; color:#93c5fd; width:68px;">Ранг ' + r + '</span>' +
                '<input type="text" class="vl-gov-input" data-edit-rank="' + r + '" value="' + this.ranks[r] + '" style="flex:1;" />' +
                '<button type="button" class="vl-gov-btn slate" data-move-up="' + r + '" ' + (idx === 0 ? 'disabled style="opacity:0.4;"' : '') + '>↑</button>' +
                '<button type="button" class="vl-gov-btn slate" data-move-dn="' + r + '" ' + (idx === rankNums.length - 1 ? 'disabled style="opacity:0.4;"' : '') + '>↓</button>' +
                (rankNums.length > 1
                  ? '<button type="button" class="vl-gov-btn red" data-del-rank="' + r + '">Удалить</button>'
                  : '') +
              '</div>'
            ).join('') +
          '</div>';
      } else if (this.leaderTab === 'uniforms') {
        rightBodyHtml =
          '<div style="font-size:11.5px; color:#cbd5e1; background:rgba(15,14,32,0.75); padding:10px 14px; border-radius:8px;">' +
            'Настройте комплект одежды для каждого ранга. При приёме на 1 ранг или изменении ранга сотрудник автоматически переодевается в выбранную форму:' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:7px; overflow-y:auto;">' +
            rankNums.map((r) => {
              const curUni = this.rankUniforms[r] || 'suit';
              return (
                '<div class="vl-gov-perm-card" style="padding:9px 14px;">' +
                  '<div style="font-size:12px; font-weight:800;">Ранг ' + r + ' — ' + this.ranks[r] + '</div>' +
                  '<select class="vl-gov-select" data-rank-uni="' + r + '">' +
                    this.uniformRegistry.map((u) => '<option value="' + u.id + '" ' + (u.id === curUni ? 'selected' : '') + '>' + u.name + '</option>').join('') +
                  '</select>' +
                '</div>'
              );
            }).join('') +
          '</div>';
      } else if (this.leaderTab === 'departments') {
        rightBodyHtml =
          '<div style="display:flex; gap:8px;">' +
            '<input type="text" class="vl-gov-input" id="vl-new-dept-name" placeholder="Название нового отдела..." style="flex:1;" />' +
            '<button type="button" class="vl-gov-btn green" id="vl-add-dept-btn">+ Создать отдел</button>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:7px; overflow-y:auto;">' +
            this.departments.map((d) =>
              '<div class="vl-gov-perm-card" style="padding:9px 12px;">' +
                '<input type="text" class="vl-gov-input" data-edit-dept="' + d.id + '" value="' + d.name + '" style="flex:1;" />' +
                (this.departments.length > 1
                  ? '<button type="button" class="vl-gov-btn red" data-del-dept="' + d.id + '">Удалить</button>'
                  : '') +
              '</div>'
            ).join('') +
          '</div>';
      }

      tablet.innerHTML =
        '<div class="vl-gov-topbar">' +
          '<div class="vl-gov-org-title">МЕНЮ ЛИДЕРА • ПРАВИТЕЛЬСТВО</div>' +
          '<button type="button" class="vl-gov-btn slate" id="vl-gov-back-main">← Назад в планшет</button>' +
        '</div>' +
        '<div class="vl-gov-leader-grid">' +
          '<div style="display:flex; flex-direction:column; gap:8px;">' + tabsHtml + '</div>' +
          '<div style="display:flex; flex-direction:column; gap:12px; overflow:hidden;">' + rightBodyHtml + '</div>' +
        '</div>';

      document.getElementById('vl-gov-back-main').onclick = () => {
        this.viewMode = 'main';
        this.render();
      };

      tablet.querySelectorAll('[data-ltab]').forEach((b) => {
        b.onclick = () => {
          this.leaderTab = b.dataset.ltab;
          this.render();
        };
      });

      const rSel = document.getElementById('vl-gov-leader-rank-sel');
      if (rSel) {
        rSel.onchange = (e) => {
          this.leaderSelectedRank = Number(e.target.value);
          this.render();
        };
      }

      tablet.querySelectorAll('[data-perm-toggle]').forEach((sw) => {
        sw.onclick = () => {
          const r = this.leaderSelectedRank;
          const key = sw.dataset.permToggle;
          if (!this.rankPermissions[r]) this.rankPermissions[r] = {};
          this.rankPermissions[r][key] = !this.rankPermissions[r][key];
          this.render();
        };
      });

      tablet.querySelectorAll('[data-car-rank]').forEach((sel) => {
        sel.onchange = () => {
          const car = this.fleetRegistry.find((c) => c.id === sel.dataset.carRank);
          if (car) car.minRank = Number(sel.value);
        };
      });

      const addRankBtn = document.getElementById('vl-add-rank-btn');
      if (addRankBtn) {
        addRankBtn.onclick = () => {
          const inp = document.getElementById('vl-new-rank-name');
          const title = (inp?.value || '').trim();
          if (!title) return;
          const nextNum = this.getMaxRank() + 1;
          this.ranks[nextNum] = title;
          this.rankUniforms[nextNum] = 'suit';
          this.rankPermissions[nextNum] = {};
          this.basicRightsDef.forEach((d) => { this.rankPermissions[nextNum][d.key] = true; });
          this.factionRightsDef.forEach((d) => { this.rankPermissions[nextNum][d.key] = true; });
          this.render();
        };
      }

      tablet.querySelectorAll('[data-edit-rank]').forEach((inp) => {
        const applyEdit = () => {
          const r = Number(inp.dataset.editRank);
          const val = inp.value.trim();
          if (val) {
            this.ranks[r] = val;
            this.getGovMembers().forEach((m) => {
              if (Number(m.factionRank) === r) m.factionRankTitle = val;
            });
          }
        };
        inp.oninput = applyEdit;
        inp.onchange = applyEdit;
      });

      tablet.querySelectorAll('[data-move-up]').forEach((btn) => {
        btn.onclick = () => {
          const r = Number(btn.dataset.moveUp);
          if (r > 1) {
            this.moveRankOrder(r, r - 1);
            this.render();
          }
        };
      });

      tablet.querySelectorAll('[data-move-dn]').forEach((btn) => {
        btn.onclick = () => {
          const r = Number(btn.dataset.moveDn);
          if (r < this.getMaxRank()) {
            this.moveRankOrder(r, r + 1);
            this.render();
          }
        };
      });

      tablet.querySelectorAll('[data-rank-item]').forEach((row) => {
        const rNum = Number(row.dataset.rankItem);
        row.ondragstart = () => { this.dragRankSrc = rNum; };
        row.ondragover = (e) => { e.preventDefault(); row.classList.add('drag-over'); };
        row.ondragleave = () => { row.classList.remove('drag-over'); };
        row.ondrop = (e) => {
          e.preventDefault();
          row.classList.remove('drag-over');
          if (this.dragRankSrc && this.dragRankSrc !== rNum) {
            this.moveRankOrder(this.dragRankSrc, rNum);
            this.dragRankSrc = null;
            this.render();
          }
        };
      });

      tablet.querySelectorAll('[data-del-rank]').forEach((btn) => {
        btn.onclick = () => {
          this.deleteRankAndReindex(Number(btn.dataset.delRank));
          this.render();
        };
      });

      tablet.querySelectorAll('[data-rank-uni]').forEach((sel) => {
        sel.onchange = () => {
          const r = Number(sel.dataset.rankUni);
          this.rankUniforms[r] = sel.value;
          this.getGovMembers().forEach((m) => {
            if (Number(m.factionRank) === r) this.applyRankToMember(m, r);
          });
        };
      });

      const addDeptBtn = document.getElementById('vl-add-dept-btn');
      if (addDeptBtn) {
        addDeptBtn.onclick = () => {
          const inp = document.getElementById('vl-new-dept-name');
          const name = (inp?.value || '').trim();
          if (!name) return;
          this.departments.push({ id: 'dept_' + Date.now(), name });
          this.render();
        };
      }

      tablet.querySelectorAll('[data-edit-dept]').forEach((inp) => {
        const applyDeptEdit = () => {
          const d = this.departments.find((x) => x.id === inp.dataset.editDept);
          const val = inp.value.trim();
          if (d && val) {
            const oldName = d.name;
            d.name = val;
            this.getGovMembers().forEach((m) => {
              if (m.factionDept === oldName) m.factionDept = val;
            });
          }
        };
        inp.oninput = applyDeptEdit;
        inp.onchange = applyDeptEdit;
      });

      tablet.querySelectorAll('[data-del-dept]').forEach((btn) => {
        btn.onclick = () => {
          if (this.departments.length <= 1) return;
          const idx = this.departments.findIndex((x) => x.id === btn.dataset.delDept);
          if (idx !== -1) {
            const removed = this.departments[idx].name;
            this.departments.splice(idx, 1);
            const fallback = this.departments[0].name;
            this.getGovMembers().forEach((m) => {
              if (m.factionDept === removed) m.factionDept = fallback;
            });
            this.render();
          }
        };
      });
    },

    openSubModal(html) {
      const sub = document.getElementById('vl-gov-submodal');
      const card = document.getElementById('vl-gov-subcard');
      if (!sub || !card) return;
      card.innerHTML = html;
      sub.classList.add('open');
    },

    closeSubModal() {
      document.getElementById('vl-gov-submodal')?.classList.remove('open');
    },

    openWantedModal() {
      const rows = this.wantedList.length
        ? this.wantedList.map((w, idx) =>
            '<div style="background:rgba(28,24,58,0.88); border:1px solid rgba(255,255,255,0.14); border-radius:8px; padding:10px 12px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">' +
              '<div>' +
                '<div style="font-size:12.5px; font-weight:900; color:#fff;">' + w.name + ' [ID ' + w.targetId + '] • Розыск: <span style="color:#f87171;">' + w.level + '/10</span></div>' +
                '<div style="font-size:10.5px; color:#cbd5e1; margin-top:2px;">Причина: <strong>' + w.reason + '</strong></div>' +
                '<div style="font-size:9.5px; color:#94a3b8; margin-top:2px;">Изменено: ' + w.updatedAt + '</div>' +
              '</div>' +
              '<div style="display:flex; gap:6px;">' +
                '<button type="button" class="vl-gov-btn orange" data-w-edit="' + idx + '">Изменить</button>' +
                '<button type="button" class="vl-gov-btn red" data-w-clear="' + idx + '">Снять розыск</button>' +
              '</div>' +
            '</div>'
          ).join('')
        : '<div style="text-align:center; padding:18px; color:#94a3b8; font-size:11.5px;">Список розыскиваемых пуст.</div>';

      this.openSubModal(
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<div style="font-size:15px; font-weight:900; color:#fff;">БАЗА ДАННЫХ РОЗЫСКИВАЕМЫХ</div>' +
          '<button type="button" class="vl-gov-btn slate" id="vl-w-close">Закрыть</button>' +
        '</div>' +
        '<div style="display:grid; grid-template-columns:1.2fr 70px 1.4fr 75px auto; gap:6px; align-items:center;">' +
          '<input type="text" class="vl-gov-input" id="vl-w-name" placeholder="Имя Фамилия" />' +
          '<input type="number" class="vl-gov-input" id="vl-w-id" placeholder="ID" />' +
          '<input type="text" class="vl-gov-input" id="vl-w-reason" placeholder="Причина розыска" />' +
          '<input type="number" class="vl-gov-input" id="vl-w-lvl" min="1" max="10" value="3" placeholder="Ур." />' +
          '<button type="button" class="vl-gov-btn green" id="vl-w-add">Добавить</button>' +
        '</div>' +
        '<div style="display:flex; flex-direction:column; gap:8px; max-height:310px; overflow-y:auto;">' + rows + '</div>'
      );

      document.getElementById('vl-w-close').onclick = () => { this.closeSubModal(); this.render(); };

      document.getElementById('vl-w-add').onclick = () => {
        const name = (document.getElementById('vl-w-name').value || '').trim();
        const targetId = Number(document.getElementById('vl-w-id').value) || 0;
        const reason = (document.getElementById('vl-w-reason').value || '').trim();
        const level = Math.max(1, Math.min(10, Number(document.getElementById('vl-w-lvl').value) || 1));
        if (!name || !reason) return;
        const ent = this.findEntityById(targetId);
        if (ent) ent.wanted = level;
        this.wantedList.unshift({ name, targetId, reason, level, updatedAt: this.getNowDateTimeStr() });
        this.openWantedModal();
      };

      document.querySelectorAll('[data-w-clear]').forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.wClear);
          const item = this.wantedList[idx];
          if (item) {
            const ent = this.findEntityById(item.targetId);
            if (ent) ent.wanted = 0;
            this.wantedList.splice(idx, 1);
          }
          this.openWantedModal();
        };
      });

      document.querySelectorAll('[data-w-edit]').forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.wEdit);
          const item = this.wantedList[idx];
          if (!item) return;
          this.openSubModal(
            '<div style="font-size:14px; font-weight:900; color:#fff;">Изменить розыск: ' + item.name + ' [ID ' + item.targetId + ']</div>' +
            '<input type="text" class="vl-gov-input" id="vl-we-reason" value="' + item.reason + '" placeholder="Новая причина" />' +
            '<input type="number" class="vl-gov-input" id="vl-we-lvl" min="1" max="10" value="' + item.level + '" />' +
            '<div style="display:flex; gap:8px;">' +
              '<button type="button" class="vl-gov-btn green" id="vl-we-save" style="flex:1;">Сохранить</button>' +
              '<button type="button" class="vl-gov-btn slate" id="vl-we-back" style="flex:1;">Назад</button>' +
            '</div>'
          );
          document.getElementById('vl-we-back').onclick = () => this.openWantedModal();
          document.getElementById('vl-we-save').onclick = () => {
            const nr = (document.getElementById('vl-we-reason').value || '').trim();
            const nl = Math.max(1, Math.min(10, Number(document.getElementById('vl-we-lvl').value) || 1));
            if (nr) item.reason = nr;
            item.level = nl;
            item.updatedAt = this.getNowDateTimeStr();
            const ent = this.findEntityById(item.targetId);
            if (ent) ent.wanted = nl;
            this.openWantedModal();
          };
        };
      });
    },

    openDepartmentPickerModal(target) {
      const tName = this.getEntityName(target);
      this.openSubModal(
        '<div style="font-size:14px; font-weight:900; color:#fff;">Установить отдел: ' + tName + '</div>' +
        '<div style="display:flex; flex-direction:column; gap:6px;">' +
          this.departments.map((d) =>
            '<button type="button" class="vl-gov-btn ' + (target.factionDept === d.name ? 'green' : 'slate') + '" data-pick-dept="' + d.name + '">' + d.name + '</button>'
          ).join('') +
        '</div>' +
        '<button type="button" class="vl-gov-btn red" id="vl-dept-cancel">Отмена</button>'
      );
      document.getElementById('vl-dept-cancel').onclick = () => this.closeSubModal();
      document.querySelectorAll('[data-pick-dept]').forEach((b) => {
        b.onclick = () => {
          target.factionDept = b.dataset.pickDept;
          if (window.VLChat) VLChat.addMessage('[Правительство] Сотруднику ' + tName + ' установлен отдел: ' + target.factionDept + '.', '#38BDF8');
          this.closeSubModal();
          this.render();
        };
      });
    },

    openTagEditorModal(target) {
      const tName = this.getEntityName(target);
      this.openSubModal(
        '<div style="font-size:14px; font-weight:900; color:#fff;">Изменить тэг сотрудника: ' + tName + '</div>' +
        '<input type="text" class="vl-gov-input" id="vl-tag-inp" value="' + (target.factionTag || '') + '" placeholder="Например: Министр / ФСО / Советник" />' +
        '<div style="display:flex; gap:8px;">' +
          '<button type="button" class="vl-gov-btn green" id="vl-tag-save" style="flex:1;">Установить</button>' +
          '<button type="button" class="vl-gov-btn slate" id="vl-tag-cancel" style="flex:1;">Отмена</button>' +
        '</div>'
      );
      document.getElementById('vl-tag-cancel').onclick = () => this.closeSubModal();
      document.getElementById('vl-tag-save').onclick = () => {
        target.factionTag = (document.getElementById('vl-tag-inp').value || '').trim();
        this.closeSubModal();
        this.render();
      };
    },

    openBonusModal(target) {
      const tName = this.getEntityName(target);
      this.openSubModal(
        '<div style="font-size:14px; font-weight:900; color:#fff;">Выдать премию: ' + tName + '</div>' +
        '<input type="number" class="vl-gov-input" id="vl-bonus-inp" value="25000" min="100" />' +
        '<div style="display:flex; gap:8px;">' +
          '<button type="button" class="vl-gov-btn green" id="vl-bonus-ok" style="flex:1;">Выплатить</button>' +
          '<button type="button" class="vl-gov-btn slate" id="vl-bonus-cancel" style="flex:1;">Отмена</button>' +
        '</div>'
      );
      document.getElementById('vl-bonus-cancel').onclick = () => this.closeSubModal();
      document.getElementById('vl-bonus-ok').onclick = () => {
        const sum = Math.max(100, Math.floor(Number(document.getElementById('vl-bonus-inp').value) || 0));
        target.cash = (Number(target.cash) || 0) + sum;
        if (window.VLChat) VLChat.addMessage('[Правительство] Сотруднику ' + tName + ' выплачена премия: ' + sum.toLocaleString('ru-RU') + ' ₽.', '#4ADE80');
        this.closeSubModal();
      };
    },

    openUniformPickerModal(target) {
      const tName = this.getEntityName(target);
      this.openSubModal(
        '<div style="font-size:14px; font-weight:900; color:#fff;">Сменить форму: ' + tName + '</div>' +
        '<div style="display:flex; flex-direction:column; gap:6px;">' +
          this.uniformRegistry.map((u) =>
            '<button type="button" class="vl-gov-btn slate" data-pick-uni="' + u.id + '">' + u.name + '</button>'
          ).join('') +
        '</div>' +
        '<button type="button" class="vl-gov-btn red" id="vl-uni-cancel">Закрыть</button>'
      );
      document.getElementById('vl-uni-cancel').onclick = () => this.closeSubModal();
      document.querySelectorAll('[data-pick-uni]').forEach((b) => {
        b.onclick = () => {
          const key = b.dataset.pickUni;
          if (target === this.getPlayer() && window.VLOutfits) {
            VLOutfits.applyPresetToPlayer(key);
          } else if (window.VLOutfits && VLOutfits.presets[key]) {
            target.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[key]));
          }
          if (window.VLChat) VLChat.addMessage('[Правительство] Форма сотрудника ' + tName + ' изменена.', '#38BDF8');
          this.closeSubModal();
        };
      });
    },

    openEpaulettesPickerModal(target) {
      const tName = this.getEntityName(target);
      this.openSubModal(
        '<div style="font-size:14px; font-weight:900; color:#fff;">Сменить погоны: ' + tName + '</div>' +
        '<div style="display:flex; flex-direction:column; gap:6px;">' +
          this.epaulettesRegistry.map((ep) =>
            '<button type="button" class="vl-gov-btn slate" data-pick-ep="' + ep.id + '">' + ep.name + '</button>'
          ).join('') +
        '</div>' +
        '<button type="button" class="vl-gov-btn red" id="vl-ep-cancel">Закрыть</button>'
      );
      document.getElementById('vl-ep-cancel').onclick = () => this.closeSubModal();
      document.querySelectorAll('[data-pick-ep]').forEach((b) => {
        b.onclick = () => {
          target.factionEpaulettes = b.dataset.pickEp;
          if (window.VLChat) VLChat.addMessage('[Правительство] Погоны сотрудника ' + tName + ' обновлены.', '#FACC15');
          this.closeSubModal();
        };
      });
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('ui:open_faction_menu', (factionId) => {
          if (factionId === 'gov') this.open('main');
        });
      }

      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape') {
          if (document.getElementById('vl-gov-submodal')?.classList.contains('open')) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeSubModal();
            return;
          }
          if (this.licModalOpen) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeLicenseModal();
            return;
          }
          if (this.isOpen) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.close();
          }
        }
      }, true);
    },
  };

  window.VLGovFaction = VLGovFaction;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovFaction.init());
  } else {
    VLGovFaction.init();
  }
})();
