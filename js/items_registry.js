(function () {
  'use strict';

  const ITEMS_DB = {
    101: {
      id: 101,
      name: 'Смартфон',
      category: 'electronics',
      stackable: false,
      maxStack: 1,
      usable: 'phone',
      svg: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <rect x="10" y="4" width="16" height="28" rx="3.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="12.2" y="7" width="11.6" height="20" rx="1.5" fill="#1e293b"/>
        <circle cx="18" cy="14" r="3" fill="#38bdf8" fill-opacity="0.35"/>
        <path d="M14.5 21H21.5" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="18" cy="29.3" r="1.2" fill="#94a3b8"/>
      </svg>`,
    },
    102: {
      id: 102,
      name: 'Бутылка воды',
      category: 'drink',
      stackable: true,
      maxStack: 20,
      usable: 'drink',
      svg: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <rect x="15" y="4" width="6" height="3.5" rx="1" fill="#e2e8f0"/>
        <path d="M14 7.5H22L23.5 11.5V29C23.5 30.5 22.3 31.5 20.8 31.5H15.2C13.7 31.5 12.5 30.5 12.5 29V11.5L14 7.5Z" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.4"/>
        <rect x="12.5" y="16" width="11" height="6.5" fill="#38bdf8"/>
        <path d="M14.5 19.2H21.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`,
    },
    103: {
      id: 103,
      name: 'Энергетик «Приморье»',
      category: 'drink',
      stackable: true,
      maxStack: 20,
      usable: 'drink',
      svg: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <rect x="12" y="6" width="12" height="24" rx="3" fill="#1e1b4b" stroke="#a855f7" stroke-width="1.6"/>
        <rect x="13" y="5" width="10" height="2" rx="1" fill="#cbd5e1"/>
        <path d="M19.5 11L15 18.5H18.5L16.5 25L21 17.5H17.5L19.5 11Z" fill="#facc15"/>
      </svg>`,
    },
    104: {
      id: 104,
      name: 'Пян-се горячий',
      category: 'food',
      stackable: true,
      maxStack: 20,
      usable: 'food',
      svg: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <path d="M8 22C8 14.5 12.5 10 18 10C23.5 10 28 14.5 28 22C28 25.5 24 27.5 18 27.5C12 27.5 8 25.5 8 22Z" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/>
        <path d="M13 13C15 15 16.5 15 18 13C19.5 15 21 15 23 13" stroke="#d97706" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M14 7.5C14 6 15.5 5.5 15.5 4M18 7C18 5.5 19.5 5 19.5 3.5M22 7.5C22 6 23.5 5.5 23.5 4" stroke="#94a3b8" stroke-width="1.3" stroke-linecap="round"/>
      </svg>`,
    },
    105: {
      id: 105,
      name: 'Аптечка малая',
      category: 'medkit',
      stackable: true,
      maxStack: 10,
      usable: 'heal',
      svg: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <path d="M14 9V7.5C14 6.7 14.7 6 15.5 6H20.5C21.3 6 22 6.7 22 7.5V9" stroke="#fca5a5" stroke-width="1.8"/>
        <rect x="6" y="9" width="24" height="20" rx="4" fill="#dc2626" stroke="#fecaca" stroke-width="1.4"/>
        <path d="M18 14V24M13 19H23" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    },
    106: {
      id: 106,
      name: 'Ремкомплект',
      category: 'repair',
      stackable: true,
      maxStack: 10,
      usable: 'repair',
      svg: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <path d="M13 10V8H23V10" stroke="#fde047" stroke-width="2"/>
        <rect x="6" y="10" width="24" height="18" rx="3.5" fill="#d97706" stroke="#fef08a" stroke-width="1.4"/>
        <rect x="6" y="16" width="24" height="3" fill="#92400e"/>
        <rect x="15.5" y="14.5" width="5" height="6" rx="1" fill="#fef08a"/>
      </svg>`,
    },
    107: {
      id: 107,
      name: 'Пачка сигарет',
      category: 'misc',
      stackable: true,
      maxStack: 20,
      usable: 'smoke',
      svg: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <rect x="10" y="7" width="16" height="22" rx="2.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
        <path d="M10 14H26V26.5C26 27.9 24.9 29 23.5 29H12.5C11.1 29 10 27.9 10 26.5V14Z" fill="#1d4ed8"/>
        <rect x="13" y="17" width="10" height="4" rx="1" fill="#facc15"/>
      </svg>`,
    },
    108: {
      id: 108,
      name: 'Ключи от квартиры',
      category: 'key',
      stackable: false,
      maxStack: 1,
      usable: null,
      svg: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <circle cx="12" cy="14" r="5" stroke="#facc15" stroke-width="2.4"/>
        <circle cx="12" cy="14" r="1.6" fill="#fef08a"/>
        <path d="M16.5 14H28V19M23.5 14V18" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,
    },
  };

  const FALLBACK_ICONS = {
    hat: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><path d="M7 22C7 14.5 11.5 9 18 9C24.5 9 29 14.5 29 22H7Z" fill="#94a3b8"/><rect x="6" y="21" width="24" height="5" rx="2.5" fill="#64748b"/></svg>`,
    mask: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><path d="M7 13L18 10L29 13V20C29 24.5 24 27.5 18 28.5C12 27.5 7 24.5 7 20V13Z" fill="#1e293b" stroke="#64748b" stroke-width="1.6"/><path d="M12 18H24M13 22H23" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    top: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><path d="M11 7L18 10L25 7L30 12L27 17.5L24.5 16V29H11.5V16L9 17.5L6 12L11 7Z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.3"/></svg>`,
    legs: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><path d="M11 7H25L26.5 29H20.5L18 17L15.5 29H9.5L11 7Z" fill="#1e293b" stroke="#64748b" stroke-width="1.3"/><path d="M11.5 9L10.5 27M24.5 9L25.5 27" stroke="#f8fafc" stroke-width="1.3"/></svg>`,
    feet: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><path d="M7 16H16.5L19 21.5H28C29.5 21.5 30 23 30 25V27H7V16Z" fill="#ea580c"/><rect x="6.5" y="26.5" width="24" height="3" rx="1.2" fill="#0f172a"/></svg>`,
    skin: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="9.5" r="4" fill="#f1c29b"/><path d="M11 16C11 14.5 12.2 13.5 14 13.5H22C23.8 13.5 25 14.5 25 16V23.5H22V30H14V23.5H11V16Z" fill="#3b82f6"/></svg>`,
    watch: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><rect x="14.5" y="4" width="7" height="28" rx="2.5" fill="#475569"/><circle cx="18" cy="18" r="7.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><path d="M18 14V18L21 19.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    bag: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><rect x="8" y="10" width="20" height="19" rx="4.5" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/><path d="M13 10V8C13 6.2 14.8 5 18 5C21.2 5 23 6.2 23 8V10" stroke="#94a3b8" stroke-width="1.8"/></svg>`,
    misc: `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><path d="M7 12L18 7L29 12V24L18 29L7 24V12Z" fill="#a16207" stroke="#fde047" stroke-width="1.4"/><path d="M7 12L18 17L29 12M18 17V29" stroke="#fde047" stroke-width="1.3"/></svg>`,
  };

  const VLItemsRegistry = {
    db: ITEMS_DB,

    findSpec(raw) {
      if (!raw) return null;
      const numId = Number(raw.id);
      if (numId && this.db[numId]) return this.db[numId];

      const low = String(raw.name || '').toLowerCase().replace(/ё/g, 'е').replace(/-/g, '');
      if (!low) return null;

      const byId = Object.values(this.db).find((spec) => {
        const sLow = spec.name.toLowerCase().replace(/ё/g, 'е').replace(/-/g, '');
        return sLow === low || sLow.includes(low) || low.includes(sLow.split(' ')[0]);
      });
      return byId || null;
    },

    getIconSvg(item) {
      if (!item) return FALLBACK_ICONS.misc;
      const spec = this.findSpec(item);
      if (spec && spec.svg) return spec.svg;

      const low = String(item.name || '').toLowerCase();
      const slot = item.slot || '';
      if (slot === 'head' || low.includes('шапк') || low.includes('фуражк') || low.includes('кепк')) return FALLBACK_ICONS.hat;
      if (slot === 'mask' || low.includes('маск') || low.includes('очки')) return FALLBACK_ICONS.mask;
      if (slot === 'top' || low.includes('толстовк') || low.includes('куртк') || low.includes('футболк')) return FALLBACK_ICONS.top;
      if (slot === 'legs' || low.includes('штан') || low.includes('брюк') || low.includes('джинс')) return FALLBACK_ICONS.legs;
      if (slot === 'feet' || low.includes('ботин') || low.includes('кроссов')) return FALLBACK_ICONS.feet;
      if (slot === 'skin' || low.includes('скин') || low.includes('костюм') || low.includes('форма')) return FALLBACK_ICONS.skin;
      if (slot === 'watch' || low.includes('час') || low.includes('браслет')) return FALLBACK_ICONS.watch;
      if (slot === 'bag' || low.includes('рюкзак') || low.includes('сумк')) return FALLBACK_ICONS.bag;
      if (low.includes('смартфон') || low.includes('телефон')) return this.db[101].svg;
      if (low.includes('вод') || low.includes('энергетик')) return this.db[102].svg;
      if (low.includes('пян') || low.includes('еда') || low.includes('бургер')) return this.db[104].svg;
      if (low.includes('аптечк') || low.includes('бинт')) return this.db[105].svg;
      if (low.includes('ремкомплект')) return this.db[106].svg;
      if (low.includes('сигарет')) return this.db[107].svg;
      if (low.includes('ключ')) return this.db[108].svg;
      return FALLBACK_ICONS.misc;
    },

    normalize(raw) {
      const spec = this.findSpec(raw);
      const count = Math.max(1, Math.floor(Number(raw.count) || 1));
      return {
        uid: raw.uid || ('itm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6)),
        id: spec ? spec.id : (Number(raw.id) || 0),
        name: spec ? spec.name : (raw.name || 'Предмет'),
        category: spec ? spec.category : (raw.category || 'misc'),
        slot: raw.slot || null,
        stackable: spec ? spec.stackable : (typeof raw.stackable === 'boolean' ? raw.stackable : true),
        maxStack: spec ? spec.maxStack : (Number(raw.maxStack) || 50),
        count,
        usable: spec ? spec.usable : (raw.usable || null),
        meta: raw.meta || {},
      };
    },
  };

  window.VLItemsRegistry = VLItemsRegistry;
})();
