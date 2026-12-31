(function () {
  'use strict';

  function injectInventoryStyles() {
    if (document.getElementById('vl-inv-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-inv-styles';
    style.textContent = `
      .vl-inv-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(10, 16, 28, 0.86) 0%, rgba(5, 9, 18, 0.95) 100%);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 44;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
        font-family: 'Montserrat', sans-serif;
        color: #f1f5f9;
      }

      .vl-inv-overlay.open {
        display: flex;
        animation: vlInvFade 0.18s ease;
      }

      @keyframes vlInvFade {
        from { opacity: 0; transform: scale(0.985); }
        to { opacity: 1; transform: scale(1); }
      }

      .vl-inv-close-top {
        position: absolute;
        top: 18px;
        right: 22px;
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(74, 168, 255, 0.45);
        color: #e2e8f0;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        padding: 7px 14px;
        border-radius: 999px;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
      }

      .vl-inv-close-top:hover {
        background: #2563eb;
        border-color: #93c5fd;
        color: #ffffff;
      }

      /* Контейнер 3-колоночного макета (Персонаж | Инвентарь 5x10 | Справа: Хранилище/Инфо) */
      .vl-inv-layout {
        width: min(1180px, 96vw);
        max-height: 90vh;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 28px;
      }

      .vl-inv-layout.storage-mode {
        gap: 36px;
      }

      /* ЛЕВАЯ КОЛОНКА: Персонаж в реальном времени и слоты экипировки */
      .vl-inv-char-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }

      .vl-inv-char-stage {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .vl-inv-preview-wrap {
        position: relative;
        width: 196px;
        height: 360px;
        border-radius: 16px;
        background: radial-gradient(circle at 50% 62%, rgba(56, 152, 255, 0.14) 0%, rgba(12, 19, 34, 0.5) 75%);
        border: 1px solid rgba(74, 168, 255, 0.24);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .vl-inv-rot-bar {
        position: absolute;
        bottom: 10px;
        display: flex;
        align-items: center;
        gap: 8px;
        background: rgba(12, 19, 34, 0.85);
        border: 1px solid rgba(74, 168, 255, 0.35);
        border-radius: 999px;
        padding: 3px 10px;
      }

      .vl-inv-rot-btn {
        background: transparent;
        border: none;
        color: #7cc4ff;
        font-weight: 900;
        font-size: 12px;
        cursor: pointer;
        padding: 2px 5px;
      }

      .vl-inv-rot-btn:hover {
        color: #ffffff;
      }

      .vl-inv-equip-vcol {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .vl-inv-equip-hrow {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .vl-eq-slot {
        position: relative;
        width: 66px;
        height: 66px;
        border-radius: 8px;
        background: rgba(20, 28, 44, 0.86);
        border: 1.5px solid rgba(148, 163, 184, 0.2);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease, transform 0.1s ease;
      }

      .vl-eq-slot:hover,
      .vl-eq-slot.drag-over {
        border-color: #38bdf8;
        background: rgba(30, 52, 86, 0.92);
      }

      .vl-eq-slot-lbl {
        font-size: 7.5px;
        font-weight: 800;
        letter-spacing: 0.4px;
        color: rgba(148, 163, 184, 0.65);
        text-transform: uppercase;
        text-align: center;
        pointer-events: none;
      }

      /* СЕТКА ИНВЕНТАРЯ И ХРАНИЛИЩА (5x10 со скроллбаром справа) */
      .vl-inv-panel {
        width: 416px;
        max-width: 92vw;
        background: rgba(12, 19, 34, 0.96);
        border: 1.5px solid rgba(74, 168, 255, 0.35);
        border-radius: 14px;
        padding: 14px 14px 12px;
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.82);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .vl-inv-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 2px;
      }

      .vl-inv-title {
        font-size: 16px;
        font-weight: 900;
        color: #ffffff;
        letter-spacing: 0.3px;
      }

      .vl-inv-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 11px;
        font-weight: 700;
        color: #93c5fd;
      }

      .vl-inv-grid-scroll {
        max-height: 386px;
        overflow-y: auto;
        padding-right: 6px;
        scrollbar-width: thin;
        scrollbar-color: #e2e8f0 rgba(30, 41, 59, 0.6);
      }

      .vl-inv-grid-scroll::-webkit-scrollbar {
        width: 4px;
      }

      .vl-inv-grid-scroll::-webkit-scrollbar-track {
        background: rgba(30, 41, 59, 0.55);
        border-radius: 4px;
      }

      .vl-inv-grid-scroll::-webkit-scrollbar-thumb {
        background: #f1f5f9;
        border-radius: 4px;
      }

      .vl-inv-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
      }

      .vl-slot {
        position: relative;
        aspect-ratio: 1 / 1;
        border-radius: 6px;
        background: rgba(24, 33, 50, 0.88);
        border: 1px solid rgba(148, 163, 184, 0.16);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        overflow: hidden;
        transition: border-color 0.12s ease, background 0.12s ease;
      }

      .vl-slot:hover {
        border-color: rgba(124, 196, 255, 0.65);
        background: rgba(32, 46, 72, 0.95);
      }

      .vl-slot.drag-over {
        border: 1.5px solid #38bdf8;
        background: rgba(37, 99, 235, 0.28);
      }

      .vl-slot.dragging-src {
        opacity: 0.35;
      }

      .vl-item-tag-top {
        position: absolute;
        top: 4px;
        left: 4px;
        background: #2563eb;
        color: #ffffff;
        font-size: 6.5px;
        font-weight: 900;
        padding: 1.5px 4px;
        border-radius: 3px;
        letter-spacing: 0.3px;
        text-transform: uppercase;
        pointer-events: none;
      }

      .vl-item-icon {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }

      .vl-item-sub {
        position: absolute;
        bottom: 3px;
        left: 4px;
        right: 4px;
        text-align: center;
        font-family: 'Roboto', sans-serif;
        font-size: 8.5px;
        font-weight: 700;
        color: #e2e8f0;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        pointer-events: none;
      }

      /* Правая колонка-подсказка (когда хранилище не открыто) */
      .vl-inv-side-hint {
        width: 240px;
        text-align: center;
        font-family: 'Roboto', sans-serif;
        font-size: 11.5px;
        line-height: 1.45;
        color: rgba(148, 163, 184, 0.65);
        padding: 16px;
      }

      /* Контекстное меню по нажатию ЛКМ (Использовать / Разъединить / Выкинуть) */
      .vl-inv-ctx {
        position: fixed;
        min-width: 158px;
        background: rgba(10, 17, 30, 0.98);
        border: 1.5px solid rgba(74, 168, 255, 0.6);
        border-radius: 10px;
        padding: 5px;
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.88);
        display: none;
        flex-direction: column;
        gap: 3px;
        z-index: 60;
      }

      .vl-inv-ctx.open {
        display: flex;
      }

      .vl-inv-ctx-title {
        padding: 5px 8px;
        font-size: 10px;
        font-weight: 800;
        color: #7cc4ff;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        margin-bottom: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 190px;
      }

      .vl-inv-ctx-btn {
        background: transparent;
        border: none;
        border-radius: 6px;
        padding: 7px 9px;
        text-align: left;
        font-family: 'Montserrat', sans-serif;
        font-size: 10.5px;
        font-weight: 700;
        color: #f1f5f9;
        cursor: pointer;
        transition: background 0.12s ease;
      }

      .vl-inv-ctx-btn:hover {
        background: rgba(56, 152, 255, 0.28);
        color: #ffffff;
      }

      .vl-inv-ctx-btn.danger {
        color: #fca5a5;
      }

      .vl-inv-ctx-btn.danger:hover {
        background: rgba(239, 68, 68, 0.28);
        color: #ffffff;
      }

      /* Всплывающее окно выбора количества при разъединении стака */
      .vl-split-modal {
        position: fixed;
        inset: 0;
        background: rgba(4, 8, 16, 0.72);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 65;
      }

      .vl-split-modal.open {
        display: flex;
      }

      .vl-split-card {
        width: 290px;
        background: rgba(12, 19, 34, 0.98);
        border: 1.5px solid rgba(74, 168, 255, 0.6);
        border-radius: 13px;
        padding: 16px;
        box-shadow: 0 20px 48px rgba(0, 0, 0, 0.88);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      /* Призрак предмета при перетаскивании зажатой ЛКМ */
      .vl-drag-ghost {
        position: fixed;
        width: 58px;
        height: 58px;
        border-radius: 8px;
        background: rgba(24, 38, 64, 0.92);
        border: 1.5px solid #38bdf8;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.75);
        display: none;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        z-index: 70;
        transform: translate(-50%, -50%) scale(1.06);
      }

      /* Подсказка подбора выброшенного предмета на земле */
      .vl-ground-hint {
        position: absolute;
        bottom: 68px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(12, 19, 34, 0.92);
        border: 1.5px solid rgba(74, 168, 255, 0.65);
        border-radius: 999px;
        padding: 7px 16px;
        font-size: 11px;
        font-weight: 800;
        color: #eaf5ff;
        display: none;
        align-items: center;
        gap: 8px;
        z-index: 24;
        pointer-events: auto;
        cursor: pointer;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.72);
      }

      .vl-ground-hint.visible {
        display: flex;
      }
    `;
    document.head.appendChild(style);
  }
  const ITEM_ICONS = {
    hat: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M7 19C7 12.5 11 8 16 8C21 8 25 12.5 25 19H7Z" fill="#94a3b8"/><rect x="6" y="18" width="20" height="4.5" rx="2" fill="#64748b"/></svg>`,
    mask: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M7 12L16 10L25 12V18C25 22 21 24.5 16 25.5C11 24.5 7 22 7 18V12Z" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/><path d="M11 16H21M12 20H20" stroke="#475569" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    top: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M10 6L16 8.5L22 6L27 10L24.5 15L22 13.5V26H10V13.5L7.5 15L5 10L10 6Z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.2"/></svg>`,
    legs: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M10 6H22L23.5 26H18L16 15L14 26H8.5L10 6Z" fill="#1e293b" stroke="#64748b" stroke-width="1.2"/><path d="M10.5 8L9.5 24M21.5 8L22.5 24" stroke="#f8fafc" stroke-width="1.2"/></svg>`,
    feet: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M7 14H15L17 19H25C26.5 19 27 20.5 27 22V24H7V14Z" fill="#ea580c"/><rect x="6.5" y="23.5" width="21" height="2.5" rx="1" fill="#0f172a"/></svg>`,
    skin: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="8.5" r="3.5" fill="#f1c29b"/><path d="M10 14C10 12.8 11 12 12.5 12H19.5C21 12 22 12.8 22 14V21H19.5V27H12.5V21H10V14Z" fill="#3b82f6"/></svg>`,
    watch: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="13" y="4" width="6" height="24" rx="2" fill="#475569"/><circle cx="16" cy="16" r="6.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><path d="M16 12.5V16L18.5 17.5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    bag: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="8" y="9" width="16" height="17" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.4"/><path d="M12 9V7C12 5.5 13.5 4.5 16 4.5C18.5 4.5 20 5.5 20 7V9" stroke="#94a3b8" stroke-width="1.6"/><rect x="11" y="16" width="10" height="6" rx="1.5" fill="#1e293b"/></svg>`,
    phone: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="10" y="5" width="12" height="22" rx="2.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/><rect x="11.8" y="7.5" width="8.4" height="16" rx="1" fill="#1e293b"/><circle cx="16" cy="25" r="1" fill="#94a3b8"/></svg>`,
    water: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="12" y="9" width="8" height="17" rx="2.5" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.2"/><rect x="13.5" y="5.5" width="5" height="3.5" rx="1" fill="#e2e8f0"/><rect x="12" y="14" width="8" height="5" fill="#38bdf8"/></svg>`,
    food: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="9" y="7" width="14" height="18" rx="3" fill="#ea580c" stroke="#fdba74" stroke-width="1.3"/><circle cx="16" cy="16" r="4" fill="#facc15"/></svg>`,
    medkit: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="6" y="9" width="20" height="16" rx="3" fill="#dc2626" stroke="#fca5a5" stroke-width="1.3"/><path d="M16 13V21M12 17H20" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    repair: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="6" y="10" width="20" height="14" rx="2.5" fill="#d97706" stroke="#fde047" stroke-width="1.3"/><path d="M12 10V8H20V10M11 17H21" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    key: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="11.5" cy="14" r="4.5" stroke="#facc15" stroke-width="2.2"/><path d="M15.5 14H25V18M21.5 14V17" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    misc: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M7 11L16 6.5L25 11V21L16 25.5L7 21V11Z" fill="#a16207" stroke="#fde047" stroke-width="1.3"/><path d="M7 11L16 15.5L25 11M16 15.5V25.5" stroke="#fde047" stroke-width="1.2"/></svg>`,
  };

  const EQUIP_SLOTS_DEF = [
    { id: 'head', label: 'ГОЛОВА' },
    { id: 'mask', label: 'ЛИЦО' },
    { id: 'top', label: 'ВЕРХ' },
    { id: 'watch', label: 'РУКИ' },
    { id: 'feet', label: 'ОБУВЬ' },
    { id: 'skin', label: 'СКИН' },
    { id: 'legs', label: 'НИЗ' },
    { id: 'bag', label: 'РЮКЗАК' },
  ];

  // Автоматическое определение параметров предмета (иконка, слот экипировки, стак, эффект)
  function classifyItemMeta(raw) {
    const name = String(raw.name || 'Предмет');
    const low = name.toLowerCase();
    const cat = String(raw.category || '').toLowerCase();
    const slot = raw.slot || null;

    if (slot === 'head' || low.includes('шапк') || low.includes('фуражк') || low.includes('кепк')) {
      return { icon: 'hat', equipSlot: 'head', stackable: false, maxStack: 1 };
    }
    if (slot === 'mask' || low.includes('маск') || low.includes('очки')) {
      return { icon: 'mask', equipSlot: 'mask', stackable: false, maxStack: 1 };
    }
    if (slot === 'top' || low.includes('толстовк') || low.includes('куртк') || low.includes('футболк') || low.includes('китель')) {
      return { icon: 'top', equipSlot: 'top', stackable: false, maxStack: 1 };
    }
    if (slot === 'legs' || low.includes('штан') || low.includes('брюк') || low.includes('джинс')) {
      return { icon: 'legs', equipSlot: 'legs', stackable: false, maxStack: 1 };
    }
    if (slot === 'feet' || low.includes('ботин') || low.includes('кроссов') || low.includes('туфл')) {
      return { icon: 'feet', equipSlot: 'feet', stackable: false, maxStack: 1 };
    }
    if (slot === 'skin' || cat === 'skin' || low.includes('скин') || low.includes('костюм') || low.includes('форма')) {
      return { icon: 'skin', equipSlot: 'skin', stackable: false, maxStack: 1 };
    }
    if (slot === 'watch' || low.includes('час') || low.includes('браслет')) {
      return { icon: 'watch', equipSlot: 'watch', stackable: false, maxStack: 1 };
    }
    if (slot === 'bag' || low.includes('рюкзак') || low.includes('сумк') || low.includes('портфел')) {
      return { icon: 'bag', equipSlot: 'bag', stackable: false, maxStack: 1 };
    }
    if (low.includes('смартфон') || low.includes('телефон')) {
      return { icon: 'phone', equipSlot: null, stackable: false, maxStack: 1, usable: 'phone' };
    }
    if (low.includes('вод') || low.includes('энергетик') || low.includes('сок') || low.includes('кофе')) {
      return { icon: 'water', equipSlot: null, stackable: true, maxStack: 20, usable: 'drink' };
    }
    if (low.includes('пян-се') || low.includes('еда') || low.includes('бургер') || low.includes('хлеб') || low.includes('пицц')) {
      return { icon: 'food', equipSlot: null, stackable: true, maxStack: 20, usable: 'food' };
    }
    if (low.includes('аптечк') || low.includes('бинт')) {
      return { icon: 'medkit', equipSlot: null, stackable: true, maxStack: 10, usable: 'heal' };
    }
    if (low.includes('ремкомплект') || low.includes('канистр')) {
      return { icon: 'repair', equipSlot: null, stackable: true, maxStack: 10, usable: 'repair' };
    }
    if (low.includes('ключ')) {
      return { icon: 'key', equipSlot: null, stackable: false, maxStack: 1 };
    }
    return { icon: 'misc', equipSlot: null, stackable: true, maxStack: 50 };
  }

  function normalizeItem(raw) {
    const meta = classifyItemMeta(raw);
    return {
      uid: raw.uid || ('itm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6)),
      id: Number(raw.id) || 0,
      name: raw.name || 'Предмет',
      category: raw.category || 'misc',
      slot: raw.slot || meta.equipSlot || null,
      icon: raw.icon || meta.icon,
      stackable: typeof raw.stackable === 'boolean' ? raw.stackable : meta.stackable,
      maxStack: Number(raw.maxStack) || meta.maxStack || 50,
      count: Math.max(1, Number(raw.count) || 1),
      wear: typeof raw.wear === 'number' ? raw.wear : null,
      usable: raw.usable || meta.usable || null,
      meta: raw.meta || {},
    };
  }
  const VLInventory = {
    isOpen: false,
    TOTAL_SLOTS: 50, // 5 x 10
    slots: new Array(50).fill(null),
    equipment: {
      head: null,
      mask: null,
      top: null,
      watch: null,
      feet: null,
      skin: null,
      legs: null,
      bag: null,
    },

    // Активное внешнее хранилище (багажник, шкаф, склад организации, сейф)
    activeStorage: null, // { id, title, slots: Array }
    groundDrops: [],
    previewDirIndex: 0,
    previewDirs: ['down', 'right', 'up', 'left'],
    previewRaf: null,

    // Состояние перетаскивания мышью (Drag & Drop)
    dragState: null, // { sourceType: 'inv'|'equip'|'storage', indexOrKey, startX, startY, active }
    ctxTarget: null,

    init() {
      injectInventoryStyles();
      this.createDOM();
      this.syncFromPlayer();
      this.hookExternalItemSources();
      this.bindEvents();
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      const hudLayer = document.getElementById('hud-layer');
      if (!modalLayer || !hudLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-inv-overlay';
      overlay.id = 'vl-inv-overlay';
      overlay.innerHTML = `
        <button type="button" class="vl-inv-close-top" id="vl-inv-close-btn">Закрыть (ESC)</button>
        <div class="vl-inv-layout" id="vl-inv-layout"></div>
      `;
      modalLayer.appendChild(overlay);

      // Контекстное меню по нажатию ЛКМ на ячейку
      const ctxMenu = document.createElement('div');
      ctxMenu.className = 'vl-inv-ctx';
      ctxMenu.id = 'vl-inv-ctx';
      document.body.appendChild(ctxMenu);

      // Модальное окно разъединения стака
      const splitModal = document.createElement('div');
      splitModal.className = 'vl-split-modal';
      splitModal.id = 'vl-split-modal';
      splitModal.innerHTML = `
        <div class="vl-split-card">
          <div style="font-size:13px; font-weight:900; color:#fff;" id="vl-split-title">Разъединить предмет</div>
          <div style="font-size:11px; color:#93c5fd;">Количество: <strong id="vl-split-val">1</strong></div>
          <input type="range" id="vl-split-range" min="1" max="1" value="1" style="width:100%; accent-color:#38bdf8;" />
          <div style="display:flex; gap:8px; margin-top:4px;">
            <button type="button" id="vl-split-ok" style="flex:1; padding:7px; border-radius:8px; border:none; background:#2563eb; color:#fff; font-family:'Montserrat',sans-serif; font-size:11px; font-weight:800; cursor:pointer;">Разделить</button>
            <button type="button" id="vl-split-cancel" style="flex:1; padding:7px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); background:rgba(30,41,59,0.85); color:#cbd5e1; font-family:'Montserrat',sans-serif; font-size:11px; font-weight:800; cursor:pointer;">Отмена</button>
          </div>
        </div>
      `;
      document.body.appendChild(splitModal);

      // Призрак предмета при перетаскивании
      const ghost = document.createElement('div');
      ghost.className = 'vl-drag-ghost';
      ghost.id = 'vl-drag-ghost';
      document.body.appendChild(ghost);

      // Плашка подбора выброшенного предмета на земле
      const groundHint = document.createElement('div');
      groundHint.className = 'vl-ground-hint';
      groundHint.id = 'vl-ground-hint';
      hudLayer.appendChild(groundHint);

      overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) {
          this.hideContextMenu();
          this.close();
        }
      });

      document.getElementById('vl-inv-close-btn').onclick = () => this.close();
      document.getElementById('vl-split-cancel').onclick = () => {
        document.getElementById('vl-split-modal').classList.remove('open');
      };
    },

    // Первичная синхронизация с VLCore.player.inventory и VLCore.player.equipped
    syncFromPlayer() {
      const p = window.VLCore?.player;
      if (!p) return;

      if (!Array.isArray(p.inventory)) p.inventory = [];
      const eq = p.equipped || {};

      // Переносим надетые стартовые вещи в слоты персонажа слева
      ['head', 'top', 'legs', 'feet'].forEach((slotKey) => {
        if (eq[slotKey] && !this.equipment[slotKey]) {
          this.equipment[slotKey] = normalizeItem({ ...eq[slotKey], slot: slotKey });
        }
      });

      // Остальные вещи из p.inventory раскладываем в сетку 5x10
      const equippedUids = new Set(
        Object.values(this.equipment)
          .filter(Boolean)
          .map((it) => it.uid)
      );

      p.inventory.forEach((rawItem) => {
        if (!rawItem) return;
        const norm = normalizeItem(rawItem);
        if (equippedUids.has(norm.uid)) return;
        const alreadyInGrid = this.slots.some((s) => s && s.uid === norm.uid);
        if (!alreadyInGrid) {
          this.addItemToSlots(norm, true);
        }
      });

      this.pushBackToPlayer();
    },

    // Обратная запись актуального состояния в VLCore.player для сохранения и HUD
    pushBackToPlayer() {
      const p = window.VLCore?.player;
      if (!p) return;

      if (!p.equipped) p.equipped = { head: null, top: null, legs: null, feet: null };
      p.equipped.head = this.equipment.head || null;
      p.equipped.top = this.equipment.top || null;
      p.equipped.legs = this.equipment.legs || null;
      p.equipped.feet = this.equipment.feet || null;

      // Синхронизация маски на лице
      if (window.VLMaskSystem) {
        VLMaskSystem.setMask(p, Boolean(this.equipment.mask));
      }

      // Если надет готовый скин/форма в слот СКИН — применяем его
      if (this.equipment.skin && window.VLOutfits) {
        const skinKey = this.equipment.skin.meta?.outfitId || 'suit';
        if (VLOutfits.presets[skinKey]) {
          VLOutfits.applyPresetToPlayer(skinKey);
        }
      } else if (window.VLOutfits && p.outfitId && p.outfitId !== 'start' && !p.factionId) {
        VLOutfits.applyPresetToPlayer('start');
      }

      const allItems = [
        ...Object.values(this.equipment).filter(Boolean),
        ...this.slots.filter(Boolean),
      ];
      p.inventory = allItems;
    },

    // Добавление любого нового предмета в инвентарь (с автоматическим стаканием)
    addItem(rawItem) {
      const item = normalizeItem(rawItem);
      const added = this.addItemToSlots(item, false);
      this.pushBackToPlayer();
      if (this.isOpen) this.render();
      return added;
    },

    addItemToSlots(item, skipPlayerSync) {
      let remaining = item.count;

      // 1. Сначала докладываем в существующие стаки с тем же названием
      if (item.stackable) {
        for (let i = 0; i < this.TOTAL_SLOTS && remaining > 0; i++) {
          const cur = this.slots[i];
          if (cur && cur.stackable && cur.name.toLowerCase() === item.name.toLowerCase() && cur.count < cur.maxStack) {
            const space = cur.maxStack - cur.count;
            const add = Math.min(space, remaining);
            cur.count += add;
            remaining -= add;
          }
        }
      }

      // 2. Оставшееся кладём в первую свободную ячейку 5x10
      while (remaining > 0) {
        const emptyIdx = this.slots.findIndex((s) => s === null);
        if (emptyIdx === -1) {
          if (window.VLChat) VLChat.addMessage('[Инвентарь] Нет свободного места в рюкзаке (50/50)!', '#EF4444');
          if (!skipPlayerSync) this.pushBackToPlayer();
          return false;
        }
        const chunk = item.stackable ? Math.min(item.maxStack, remaining) : 1;
        this.slots[emptyIdx] = normalizeItem({
          ...item,
          uid: 'itm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
          count: chunk,
        });
        remaining -= chunk;
      }

      if (!skipPlayerSync) this.pushBackToPlayer();
      return true;
    },

    // Перехват VLFactory.createItem и /give, чтобы ВСЕ новые предметы попадали в 5x10
    hookExternalItemSources() {
      if (window.VLCore?.player && Array.isArray(VLCore.player.inventory)) {
        const invArr = VLCore.player.inventory;
        if (!invArr._vlHooked) {
          const origPush = invArr.push.bind(invArr);
          invArr.push = (...items) => {
            items.forEach((it) => {
              const norm = normalizeItem(it);
              const exists = this.slots.some((s) => s && s.uid === norm.uid) ||
                Object.values(this.equipment).some((e) => e && e.uid === norm.uid);
              if (!exists) {
                this.addItemToSlots(norm, true);
              }
            });
            return origPush(...items);
          };
          invArr._vlHooked = true;
        }
      }
    },

    // Использование / надевание предмета
    useItemAt(slotIdx) {
      const item = this.slots[slotIdx];
      if (!item) return;

      // Если это одежда, маска, аксессуар или скин — надеваем в соответствующий слот персонажа
      if (item.slot && Object.prototype.hasOwnProperty.call(this.equipment, item.slot)) {
        const prevEquipped = this.equipment[item.slot];
        this.equipment[item.slot] = item;
        this.slots[slotIdx] = prevEquipped || null;
        this.pushBackToPlayer();
        if (window.VLChat) VLChat.addMessage(`* Вы надели: ${item.name}`, '#E09EFF');
        this.render();
        return;
      }

      const p = window.VLCore?.player;
      if (item.usable === 'phone') {
        this.close();
        if (window.VLPhone) VLPhone.open();
        return;
      }

      if (item.usable === 'food' && p) {
        p.hunger = Math.min(100, (p.hunger || 0) + 28);
        if (window.VLChat) VLChat.addMessage(`* Вы съели «${item.name}» (+28 сытости).`, '#58D68D');
      } else if (item.usable === 'drink' && p) {
        p.energy = Math.min(100, (p.energy || 0) + 22);
        p.hunger = Math.min(100, (p.hunger || 0) + 8);
        if (window.VLChat) VLChat.addMessage(`* Вы выпили «${item.name}» (+22 бодрости).`, '#38BDF8');
      } else if (item.usable === 'heal' && p) {
        p.health = Math.min(100, (p.health || 0) + 45);
        if (window.VLChat) VLChat.addMessage(`* Вы использовали «${item.name}» (+45 здоровья).`, '#58D68D');
      } else {
        if (window.VLChat) VLChat.addMessage(`* Вы использовали: ${item.name}`, '#E09EFF');
      }

      item.count -= 1;
      if (item.count <= 0) {
        this.slots[slotIdx] = null;
      }
      this.pushBackToPlayer();
      this.render();
    },

    // Разъединение стака (отделяем N штук в свободную ячейку)
    openSplitDialog(slotIdx) {
      const item = this.slots[slotIdx];
      if (!item || item.count <= 1) return;

      const emptyIdx = this.slots.findIndex((s) => s === null);
      if (emptyIdx === -1) {
        if (window.VLChat) VLChat.addMessage('[Инвентарь] Нет пустой ячейки для разделения.', '#EF4444');
        return;
      }

      const modal = document.getElementById('vl-split-modal');
      const range = document.getElementById('vl-split-range');
      const valLbl = document.getElementById('vl-split-val');
      const titleLbl = document.getElementById('vl-split-title');

      titleLbl.textContent = `Разъединить: ${item.name}`;
      range.min = '1';
      range.max = String(item.count - 1);
      const mid = Math.max(1, Math.floor(item.count / 2));
      range.value = String(mid);
      valLbl.textContent = `${mid} из ${item.count} шт.`;

      range.oninput = () => {
        valLbl.textContent = `${range.value} из ${item.count} шт.`;
      };

      document.getElementById('vl-split-ok').onclick = () => {
        const splitCount = Math.max(1, Math.min(item.count - 1, Number(range.value) || 1));
        item.count -= splitCount;
        this.slots[emptyIdx] = normalizeItem({
          ...item,
          uid: 'itm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
          count: splitCount,
        });
        modal.classList.remove('open');
        this.pushBackToPlayer();
        this.render();
      };

      modal.classList.add('open');
    },

    // Выбросить предмет на землю в мир (через VLDepthWorld с возможностью подобрать обратно)
    dropItemAt(slotIdx) {
      const item = this.slots[slotIdx];
      if (!item) return;

      this.slots[slotIdx] = null;
      this.pushBackToPlayer();

      const p = window.VLCore?.player || { x: 0, y: 0 };
      const dropId = 'drop_' + Date.now() + '_' + Math.floor(Math.random() * 999);
      const dropObj = {
        id: dropId,
        x: Math.round((p.x || 0) + (Math.random() - 0.5) * 28),
        y: Math.round((p.y || 0) + 12),
        item: { ...item },
      };
      this.groundDrops.push(dropObj);

      if (window.VLDepthWorld) {
        VLDepthWorld.registerObject({
          id: dropId,
          type: 'prop',
          x: dropObj.x,
          y: dropObj.y,
          width: 28,
          height: 24,
          solid: false,
          interactable: true,
          interactLabel: `Подобрать: ${item.name}`,
          render: (ctx, sx, sy) => {
            ctx.save();
            ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
            ctx.beginPath();
            ctx.ellipse(sx, sy + 2, 11, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#d97706';
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(sx - 8, sy - 10, 16, 11, 2.5);
            ctx.fill();
            ctx.stroke();

            ctx.font = '700 8.5px Montserrat, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#fef08a';
            ctx.fillText(`${item.name}${item.count > 1 ? ` (${item.count})` : ''}`, sx, sy - 15);
            ctx.restore();
          },
        });
      }

      if (window.VLChat) {
        VLChat.addMessage(`* Вы выбросили на землю: ${item.name}${item.count > 1 ? ` (${item.count} шт.)` : ''}`, '#E09EFF');
      }
      this.render();
    },

    pickupNearestDrop() {
      const p = window.VLCore?.player;
      if (!p || !this.groundDrops.length) return;

      let bestIdx = -1;
      let bestDist = 58;
      this.groundDrops.forEach((d, i) => {
        const dist = Math.hypot(d.x - (p.x || 0), d.y - (p.y || 0));
        if (dist <= bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });

      if (bestIdx === -1) return;
      const [picked] = this.groundDrops.splice(bestIdx, 1);
      if (window.VLDepthWorld) VLDepthWorld.unregisterObject(picked.id);

      this.addItem(picked.item);
      if (window.VLChat) {
        VLChat.addMessage(`* Вы подобрали с земли: ${picked.item.name}${picked.item.count > 1 ? ` (${picked.item.count} шт.)` : ''}`, '#58D68D');
      }
    },
    // Открытие обычного инвентаря (из радиального меню)
    open() {
      if (window.VLChat && VLChat.isOpen) return;
      this.activeStorage = null;
      this.isOpen = true;
      this.syncFromPlayer();
      this.hookExternalItemSources();
      document.getElementById('vl-inv-overlay')?.classList.add('open');
      this.render();
      this.startCharacterPreviewLoop();
    },

    // Открытие режима хранилища (Слева: Инвентарь 5x10, Справа: Багажник / Шкаф / Склад / Сейф)
    openStorage(storageConfig) {
      if (!storageConfig) return this.open();
      const cap = Math.max(10, Number(storageConfig.capacity) || 50);
      const rawItems = Array.isArray(storageConfig.items) ? storageConfig.items : [];
      const stSlots = new Array(cap).fill(null);
      rawItems.forEach((it, idx) => {
        if (it && idx < cap) stSlots[idx] = normalizeItem(it);
      });

      this.activeStorage = {
        id: storageConfig.id || 'storage_1',
        title: storageConfig.title || 'Хранилище',
        slots: stSlots,
        onChange: typeof storageConfig.onChange === 'function' ? storageConfig.onChange : null,
      };

      this.isOpen = true;
      this.syncFromPlayer();
      document.getElementById('vl-inv-overlay')?.classList.add('open');
      this.render();
    },

    close() {
      this.isOpen = false;
      this.activeStorage = null;
      this.dragState = null;
      this.hideContextMenu();
      document.getElementById('vl-drag-ghost').style.display = 'none';
      document.getElementById('vl-split-modal').classList.remove('open');
      document.getElementById('vl-inv-overlay')?.classList.remove('open');
      if (this.previewRaf) {
        cancelAnimationFrame(this.previewRaf);
        this.previewRaf = null;
      }
    },

    hideContextMenu() {
      const ctx = document.getElementById('vl-inv-ctx');
      if (ctx) ctx.classList.remove('open');
      this.ctxTarget = null;
    },

    showContextMenu(clientX, clientY, slotIdx) {
      const item = this.slots[slotIdx];
      const ctx = document.getElementById('vl-inv-ctx');
      if (!item || !ctx) return;

      this.ctxTarget = slotIdx;
      const actionLabel = item.slot ? 'Надеть' : 'Использовать';

      ctx.innerHTML = `
        <div class="vl-inv-ctx-title">${item.name}</div>
        <button type="button" class="vl-inv-ctx-btn" id="vl-ctx-use">${actionLabel}</button>
        ${item.count > 1 ? `<button type="button" class="vl-inv-ctx-btn" id="vl-ctx-split">Разъединить</button>` : ''}
        <button type="button" class="vl-inv-ctx-btn danger" id="vl-ctx-drop">Выкинуть</button>
      `;

      ctx.style.left = `${Math.min(window.innerWidth - 180, clientX + 6)}px`;
      ctx.style.top = `${Math.min(window.innerHeight - 140, clientY + 6)}px`;
      ctx.classList.add('open');

      document.getElementById('vl-ctx-use').onclick = () => {
        this.hideContextMenu();
        this.useItemAt(slotIdx);
      };
      if (item.count > 1) {
        document.getElementById('vl-ctx-split').onclick = () => {
          this.hideContextMenu();
          this.openSplitDialog(slotIdx);
        };
      }
      document.getElementById('vl-ctx-drop').onclick = () => {
        this.hideContextMenu();
        this.dropItemAt(slotIdx);
      };
    },

    renderSlotInnerHtml(item, badgeText) {
      if (!item) return '';
      const subText = item.count > 1
        ? `${item.count} шт.`
        : (typeof item.wear === 'number' ? `Износ ${item.wear}%` : item.name);

      return `
        ${badgeText ? `<span class="vl-item-tag-top">${badgeText}</span>` : ''}
        <div class="vl-item-icon">${ITEM_ICONS[item.icon] || ITEM_ICONS.misc}</div>
        <div class="vl-item-sub">${subText}</div>
      `;
    },

    render() {
      const layout = document.getElementById('vl-inv-layout');
      if (!layout) return;

      const isStorage = Boolean(this.activeStorage);
      layout.classList.toggle('storage-mode', isStorage);

      const usedSlots = this.slots.filter(Boolean).length;
      const pName = window.VLCore?.player?.shortName || 'Денис Вишневский';

      const invPanelHtml = `
        <div class="vl-inv-panel">
          <div class="vl-inv-head">
            <div class="vl-inv-title">Инвентарь</div>
            <div class="vl-inv-meta">
              <span>${pName}</span>
              <span>•</span>
              <span>${usedSlots} / ${this.TOTAL_SLOTS}</span>
            </div>
          </div>
          <div class="vl-inv-grid-scroll">
            <div class="vl-inv-grid" id="vl-inv-main-grid">
              ${this.slots.map((it, idx) => `
                <div class="vl-slot" data-zone="inv" data-idx="${idx}" title="${it ? it.name : 'Пустая ячейка'}">
                  ${this.renderSlotInnerHtml(it, null)}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      if (isStorage) {
        // Режим хранилища: СЛЕВА инвентарь игрока, СПРАВА система хранения (Багажник / Шкаф / Склад)
        const st = this.activeStorage;
        const stUsed = st.slots.filter(Boolean).length;
        layout.innerHTML = `
          ${invPanelHtml}
          <div class="vl-inv-panel">
            <div class="vl-inv-head">
              <div class="vl-inv-title">${st.title}</div>
              <div class="vl-inv-meta"><span>${stUsed} / ${st.slots.length}</span></div>
            </div>
            <div class="vl-inv-grid-scroll">
              <div class="vl-inv-grid" id="vl-inv-storage-grid">
                ${st.slots.map((it, idx) => `
                  <div class="vl-slot" data-zone="storage" data-idx="${idx}" title="${it ? it.name : 'Пустая ячейка'}">
                    ${this.renderSlotInnerHtml(it, null)}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      } else {
        // Обычный режим: СЛЕВА персонаж в реальном времени со слотами, ПО ЦЕНТРУ инвентарь 5x10, СПРАВА инфо-зона
        const vSlots = ['head', 'mask', 'top', 'watch', 'feet'];
        const hSlots = ['skin', 'legs', 'bag'];

        const renderEqSlotHtml = (slotId) => {
          const def = EQUIP_SLOTS_DEF.find((d) => d.id === slotId);
          const eqItem = this.equipment[slotId];
          return `
            <div class="vl-eq-slot" data-zone="equip" data-eqkey="${slotId}" title="${eqItem ? `${eqItem.name} (нажмите чтобы снять)` : def.label}">
              ${eqItem
                ? this.renderSlotInnerHtml(eqItem, 'НАДЕТО')
                : `<span class="vl-eq-slot-lbl">${def.label}</span>`
              }
            </div>
          `;
        };

        layout.innerHTML = `
          <div class="vl-inv-char-col">
            <div class="vl-inv-char-stage">
              <div class="vl-inv-preview-wrap">
                <canvas id="vl-inv-char-canvas" width="180" height="310"></canvas>
                <div class="vl-inv-rot-bar">
                  <button type="button" class="vl-inv-rot-btn" id="vl-char-rot-l">◀</button>
                  <span style="font-size:9px; font-weight:800; color:#cbd5e1;">ОСМОТР</span>
                  <button type="button" class="vl-inv-rot-btn" id="vl-char-rot-r">▶</button>
                </div>
              </div>
              <div class="vl-inv-equip-vcol">
                ${vSlots.map(renderEqSlotHtml).join('')}
              </div>
            </div>
            <div class="vl-inv-equip-hrow">
              ${hSlots.map(renderEqSlotHtml).join('')}
            </div>
          </div>

          ${invPanelHtml}

          <div class="vl-inv-side-hint">
            Здесь будет отображаться инвентарь транспорта, сейфа дома или других хранилищ, когда вы будете находиться рядом.
          </div>
        `;

        document.getElementById('vl-char-rot-l').onclick = () => {
          this.previewDirIndex = (this.previewDirIndex + 3) % 4;
        };
        document.getElementById('vl-char-rot-r').onclick = () => {
          this.previewDirIndex = (this.previewDirIndex + 1) % 4;
        };
      }

      this.bindGridInteractions(layout);
    },

    // Живая отрисовка персонажа в реальном времени внутри окна инвентаря
    startCharacterPreviewLoop() {
      if (this.previewRaf) cancelAnimationFrame(this.previewRaf);
      const tick = () => {
        if (!this.isOpen) return;
        const canvas = document.getElementById('vl-inv-char-canvas');
        const p = window.VLCore?.player;
        if (canvas && p && window.VLCharacterRenderer && window.VLOutfits) {
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          const dir = this.previewDirs[this.previewDirIndex] || 'down';
          const app = VLOutfits.resolvePlayerAppearance(p);
          const breathe = Math.sin(performance.now() / 420) * 0.7;

          ctx.save();
          ctx.translate(canvas.width / 2, canvas.height - 26);
          ctx.scale(3.65, 3.65);

          ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
          ctx.beginPath();
          ctx.ellipse(0, 2, 15, 5.5, 0, 0, Math.PI * 2);
          ctx.fill();

          if (dir === 'left' || dir === 'right') {
            VLCharacterRenderer.drawSideProfile(ctx, dir, app, 0, breathe, 0, false);
          } else {
            VLCharacterRenderer.drawFrontOrBack(ctx, dir, app, 0, breathe, 0, false);
          }
          ctx.restore();
        }
        this.previewRaf = requestAnimationFrame(tick);
      };
      this.previewRaf = requestAnimationFrame(tick);
    },
    // Обработка зажатия ЛКМ (перетаскивание + стак) и короткого клика ЛКМ (контекстное меню)
    bindGridInteractions(layout) {
      const ghost = document.getElementById('vl-drag-ghost');

      const getSourceItem = (zone, idOrKey) => {
        if (zone === 'inv') return this.slots[Number(idOrKey)] || null;
        if (zone === 'equip') return this.equipment[idOrKey] || null;
        if (zone === 'storage' && this.activeStorage) return this.activeStorage.slots[Number(idOrKey)] || null;
        return null;
      };

      layout.querySelectorAll('.vl-slot, .vl-eq-slot').forEach((cell) => {
        cell.addEventListener('mousedown', (e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          this.hideContextMenu();

          const zone = cell.dataset.zone;
          const idOrKey = zone === 'equip' ? cell.dataset.eqkey : cell.dataset.idx;
          const item = getSourceItem(zone, idOrKey);
          if (!item) return;

          this.dragState = {
            zone,
            idOrKey,
            item,
            startX: e.clientX,
            startY: e.clientY,
            dragging: false,
            cellEl: cell,
          };
        });
      });

      const onMouseMove = (e) => {
        if (!this.dragState) return;
        const dist = Math.hypot(e.clientX - this.dragState.startX, e.clientY - this.dragState.startY);
        if (!this.dragState.dragging && dist > 6) {
          this.dragState.dragging = true;
          this.dragState.cellEl?.classList.add('dragging-src');
          ghost.innerHTML = ITEM_ICONS[this.dragState.item.icon] || ITEM_ICONS.misc;
          ghost.style.display = 'flex';
        }
        if (this.dragState.dragging) {
          ghost.style.left = `${e.clientX}px`;
          ghost.style.top = `${e.clientY}px`;
        }
      };

      const onMouseUp = (e) => {
        if (!this.dragState) return;
        const ds = this.dragState;
        this.dragState = null;

        ds.cellEl?.classList.remove('dragging-src');
        ghost.style.display = 'none';

        // Короткий клик ЛКМ без перетаскивания -> открываем меню действий (Использовать / Разъединить / Выкинуть)
        if (!ds.dragging) {
          if (ds.zone === 'inv') {
            this.showContextMenu(e.clientX, e.clientY, Number(ds.idOrKey));
          } else if (ds.zone === 'equip') {
            // Клик по надетой вещи снимает её в первую свободную ячейку рюкзака
            const emptyIdx = this.slots.findIndex((s) => s === null);
            if (emptyIdx !== -1) {
              this.slots[emptyIdx] = ds.item;
              this.equipment[ds.idOrKey] = null;
              this.pushBackToPlayer();
              this.render();
            }
          }
          return;
        }

        // Определяем целевую ячейку под курсором при отпускании ЛКМ
        const elUnder = document.elementFromPoint(e.clientX, e.clientY);
        const targetCell = elUnder?.closest('.vl-slot, .vl-eq-slot');
        if (!targetCell) return;

        const tZone = targetCell.dataset.zone;
        const tId = tZone === 'equip' ? targetCell.dataset.eqkey : Number(targetCell.dataset.idx);
        if (ds.zone === tZone && String(ds.idOrKey) === String(tId)) return;

        this.transferOrStack(ds.zone, ds.idOrKey, tZone, tId);
      };

      window.onmousemove = onMouseMove;
      window.onmouseup = onMouseUp;
    },

    transferOrStack(srcZone, srcId, dstZone, dstId) {
      const getContainer = (z) => {
        if (z === 'inv') return this.slots;
        if (z === 'storage' && this.activeStorage) return this.activeStorage.slots;
        return null;
      };

      // Перетаскивание в слот экипировки персонажа слева
      if (dstZone === 'equip') {
        const srcArr = getContainer(srcZone);
        if (!srcArr) return;
        const item = srcArr[Number(srcId)];
        if (!item) return;

        if (item.slot !== dstId) {
          if (window.VLChat) VLChat.addMessage('[Инвентарь] Этот предмет не подходит для данного слота.', '#EF4444');
          return;
        }

        const prevEq = this.equipment[dstId];
        this.equipment[dstId] = item;
        srcArr[Number(srcId)] = prevEq || null;
        this.pushBackToPlayer();
        if (this.activeStorage?.onChange) this.activeStorage.onChange(this.activeStorage.slots);
        this.render();
        return;
      }

      // Снятие со слота экипировки в рюкзак или хранилище
      if (srcZone === 'equip') {
        const dstArr = getContainer(dstZone);
        if (!dstArr) return;
        const eqItem = this.equipment[srcId];
        const targetItem = dstArr[dstId];
        if (!eqItem) return;

        if (!targetItem) {
          dstArr[dstId] = eqItem;
          this.equipment[srcId] = null;
        } else if (targetItem.slot === srcId) {
          dstArr[dstId] = eqItem;
          this.equipment[srcId] = targetItem;
        }
        this.pushBackToPlayer();
        if (this.activeStorage?.onChange) this.activeStorage.onChange(this.activeStorage.slots);
        this.render();
        return;
      }

      // Перемещение / стак между ячейками инвентаря и хранилища
      const srcArr = getContainer(srcZone);
      const dstArr = getContainer(dstZone);
      if (!srcArr || !dstArr) return;

      const sIdx = Number(srcId);
      const dIdx = Number(dstId);
      const srcItem = srcArr[sIdx];
      const dstItem = dstArr[dIdx];
      if (!srcItem) return;

      if (!dstItem) {
        dstArr[dIdx] = srcItem;
        srcArr[sIdx] = null;
      } else if (
        srcItem.stackable &&
        dstItem.stackable &&
        srcItem.name.toLowerCase() === dstItem.name.toLowerCase() &&
        dstItem.count < dstItem.maxStack
      ) {
        // Объединение одинаковых предметов в один стак!
        const space = dstItem.maxStack - dstItem.count;
        const moveQty = Math.min(space, srcItem.count);
        dstItem.count += moveQty;
        srcItem.count -= moveQty;
        if (srcItem.count <= 0) {
          srcArr[sIdx] = null;
        }
      } else {
        // Обмен местами (Swap)
        dstArr[dIdx] = srcItem;
        srcArr[sIdx] = dstItem;
      }

      this.pushBackToPlayer();
      if (this.activeStorage?.onChange) {
        this.activeStorage.onChange(this.activeStorage.slots);
      }
      this.render();
    },

    updateGroundHint() {
      const hint = document.getElementById('vl-ground-hint');
      const p = window.VLCore?.player;
      if (!hint || !p || !this.groundDrops.length) {
        hint?.classList.remove('visible');
        return;
      }

      const near = this.groundDrops.find((d) => Math.hypot(d.x - (p.x || 0), d.y - (p.y || 0)) <= 58);
      if (near) {
        hint.textContent = `Нажмите здесь или [G], чтобы подобрать: ${near.item.name} (${near.item.count} шт.)`;
        hint.classList.add('visible');
      } else {
        hint.classList.remove('visible');
      }
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('ui:open_inventory', () => this.open());
        VLBus.on('ui:open_storage', (cfg) => this.openStorage(cfg));
        VLBus.on('render:frame', () => {
          this.hookExternalItemSources();
          this.updateGroundHint();
        });
      }

      document.getElementById('vl-ground-hint')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pickupNearestDrop();
      });

      document.addEventListener('mousedown', (e) => {
        const ctx = document.getElementById('vl-inv-ctx');
        if (ctx && ctx.classList.contains('open') && !ctx.contains(e.target)) {
          this.hideContextMenu();
        }
      });

      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        if (e.code === 'Escape' && this.isOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.close();
        } else if (e.code === 'KeyG' && !this.isOpen) {
          this.pickupNearestDrop();
        }
      }, true);
    },
  };

  window.VLInventory = VLInventory;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLInventory.init());
  } else {
    VLInventory.init();
  }
})();
