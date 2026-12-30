(function () {
  'use strict';

  // Единый справочник всех организаций и рангов (подходит и для игрока, и для /botfrac)
  const FACTION_CATALOG = {
    mvd: {
      id: 'mvd',
      name: 'МВД России',
      playerStatus: 'Сотрудник МВД',
      badgeColor: '#2563eb',
      hasEpaulettes: true,
      uniform: 'mvd',
      defaultDept: 'ППС',
      ranks: {
        1: 'Рядовой полиции', 2: 'Младший сержант', 3: 'Сержант полиции', 4: 'Старшина полиции',
        5: 'Лейтенант полиции', 6: 'Старший лейтенант', 7: 'Капитан полиции', 8: 'Майор полиции',
        9: 'Подполковник полиции', 10: 'Генерал-майор полиции',
      },
    },
    dps: {
      id: 'dps',
      name: 'ДПС ГИБДД',
      playerStatus: 'Инспектор ДПС',
      badgeColor: '#0284c7',
      hasEpaulettes: true,
      uniform: 'dps',
      defaultDept: 'ОБ ДПС',
      ranks: {
        1: 'Инспектор ДПС', 2: 'Младший сержант ДПС', 3: 'Сержант ДПС', 4: 'Старшина ДПС',
        5: 'Лейтенант ДПС', 6: 'Старший лейтенант ДПС', 7: 'Капитан ДПС', 8: 'Майор ДПС',
        9: 'Подполковник ДПС', 10: 'Начальник УГИБДД',
      },
    },
    smp: {
      id: 'smp',
      name: 'СМП Владивосток',
      playerStatus: 'Сотрудник МЗ',
      badgeColor: '#dc2626',
      hasEpaulettes: false,
      uniform: 'medic',
      defaultDept: 'Скорая помощь',
      ranks: {
        1: 'Интерн', 2: 'Фельдшер', 3: 'Врач-терапевт', 4: 'Врач-травматолог',
        5: 'Врач-хирург', 6: 'Старший врач', 7: 'Заведующий отделением', 8: 'Зам. главврача',
        9: 'Главный врач', 10: 'Министр здравоохранения',
      },
    },
    fsb: {
      id: 'fsb',
      name: 'ФСБ России',
      playerStatus: 'Сотрудник ФСБ',
      badgeColor: '#1e293b',
      hasEpaulettes: true,
      uniform: 'mvd',
      defaultDept: 'Управление «А»',
      ranks: {
        1: 'Стажёр ФСБ', 2: 'Младший оперуполномоченный', 3: 'Оперуполномоченный', 4: 'Старший оперуполномоченный',
        5: 'Лейтенант ФСБ', 6: 'Капитан ФСБ', 7: 'Майор ФСБ', 8: 'Подполковник ФСБ',
        9: 'Полковник ФСБ', 10: 'Генерал-майор ФСБ',
      },
    },
    gov: {
      id: 'gov',
      name: 'Правительство ПК',
      playerStatus: 'Сотрудник Правительства',
      badgeColor: '#4f46e5',
      hasEpaulettes: false,
      uniform: 'start',
      defaultDept: 'Аппарат Губернатора',
      ranks: {
        1: 'Стажёр', 2: 'Секретарь', 3: 'Охранник', 4: 'Начальник охраны',
        5: 'Адвокат', 6: 'Ревизор', 7: 'Депутат', 8: 'Министр',
        9: 'Вице-губернатор', 10: 'Губернатор',
      },
    },
    army: {
      id: 'army',
      name: 'Вооружённые Силы',
      playerStatus: 'Военнослужащий',
      badgeColor: '#15803d',
      hasEpaulettes: true,
      uniform: 'mvd',
      defaultDept: 'Мотострелковый батальон',
      ranks: {
        1: 'Рядовой', 2: 'Ефрейтор', 3: 'Сержант', 4: 'Прапорщик',
        5: 'Лейтенант', 6: 'Капитан', 7: 'Майор', 8: 'Подполковник',
        9: 'Полковник', 10: 'Генерал армии',
      },
    },
    fsin: {
      id: 'fsin',
      name: 'ФСИН России',
      playerStatus: 'Сотрудник ФСИН',
      badgeColor: '#475569',
      hasEpaulettes: true,
      uniform: 'mvd',
      defaultDept: 'Отдел охраны',
      ranks: {
        1: 'Младший инспектор', 2: 'Сержант внутренней службы', 3: 'Прапорщик вн. службы', 4: 'Лейтенант вн. службы',
        5: 'Старший лейтенант', 6: 'Капитан вн. службы', 7: 'Майор вн. службы', 8: 'Подполковник вн. службы',
        9: 'Полковник вн. службы', 10: 'Начальник УФСИН',
      },
    },
    trk: {
      id: 'trk',
      name: 'ТРК «Приморье»',
      playerStatus: 'Сотрудник ТРК',
      badgeColor: '#9333ea',
      hasEpaulettes: false,
      uniform: 'start',
      defaultDept: 'Редакция новостей',
      ranks: {
        1: 'Стажёр редакции', 2: 'Корреспондент', 3: 'Радиоведущий', 4: 'Телеведущий',
        5: 'Оператор', 6: 'Редактор эфира', 7: 'Продюсер', 8: 'Зам. директора ТРК',
        9: 'Главный редактор', 10: 'Директор ТРК',
      },
    },
  };

  // Раздельные мужские и женские пулы имён и фамилий (строго без повторов и путаницы пола)
  const MALE_FIRST_NAMES = [
    'Артём', 'Максим', 'Кирилл', 'Илья', 'Роман', 'Егор', 'Никита', 'Дмитрий',
    'Александр', 'Михаил', 'Андрей', 'Сергей', 'Алексей', 'Владислав', 'Тимур',
    'Руслан', 'Станислав', 'Олег', 'Павел', 'Константин', 'Глеб', 'Матвей', 'Ярослав',
  ];

  const MALE_LAST_NAMES = [
    'Соколов', 'Ковалёв', 'Волков', 'Морозов', 'Лебедев', 'Новиков', 'Петров',
    'Смирнов', 'Васильев', 'Зайцев', 'Павлов', 'Семёнов', 'Голубев', 'Виноградов',
    'Богданов', 'Воробьёв', 'Фёдоров', 'Михайлов', 'Беляев', 'Тарасов', 'Белов', 'Комаров',
  ];

  const FEMALE_FIRST_NAMES = [
    'Анна', 'Ксения', 'Дарья', 'Алина', 'Виктория', 'Полина', 'Екатерина', 'Мария',
    'София', 'Валерия', 'Анастасия', 'Елизавета', 'Кристина', 'Вероника', 'Ольга',
    'Татьяна', 'Юлия', 'Наталья', 'Диана', 'Милана', 'Арина', 'Ульяна',
  ];

  const FEMALE_LAST_NAMES = [
    'Соколова', 'Ковалёва', 'Волкова', 'Морозова', 'Лебедева', 'Новикова', 'Петрова',
    'Смирнова', 'Васильева', 'Зайцева', 'Павлова', 'Семёнова', 'Голубева', 'Виноградова',
    'Богданова', 'Воробьёва', 'Фёдорова', 'Михайлова', 'Беляева', 'Тарасова', 'Белова', 'Комарова',
  ];

  const RANDOM_ITEMS_POOL = [
    { id: 101, name: 'Смартфон', count: 1 },
    { id: 102, name: 'Бутылка воды', count: 1 },
    { id: 103, name: 'Энергетик «Приморье»', count: 1 },
    { id: 104, name: 'Пян-се горячий', count: 1 },
    { id: 105, name: 'Аптечка малая', count: 1 },
    { id: 106, name: 'Ремкомплект', count: 1 },
    { id: 107, name: 'Пачка сигарет', count: 1 },
    { id: 108, name: 'Ключи от квартиры', count: 1 },
  ];

  function generateRandomAppearance(isFemale) {
    const hatColors = ['#1e293b', '#334155', '#475569', '#7f1d1d', '#1e3a8a', '#374151'];
    const topColors = isFemale
      ? ['#db2777', '#9333ea', '#0284c7', '#e11d48', '#0d9488', '#4f46e5', '#64748b']
      : ['#2563eb', '#1e293b', '#0f766e', '#374151', '#7c2d12', '#1d4ed8', '#334155'];
    const bootColors = ['#111827', '#1e293b', '#92400e', '#374151', '#d97706'];

    const topCol = topColors[Math.floor(Math.random() * topColors.length)];
    const hatCol = hatColors[Math.floor(Math.random() * hatColors.length)];
    const bootCol = bootColors[Math.floor(Math.random() * bootColors.length)];

    return {
      head: Math.random() < 0.55
        ? { type: 'beanie', color: hatCol, trimColor: '#0f172a' }
        : { type: 'none' },
      top: {
        type: 'hoodie',
        color: topCol,
        accentColor: '#0f172a',
        sleeveColor: topCol,
      },
      legs: {
        type: 'adidas_pants',
        color: Math.random() < 0.7 ? '#181c22' : '#1e293b',
        stripeColor: Math.random() < 0.65 ? '#f4f7fb' : null,
      },
      feet: {
        type: 'winter_boots',
        color: bootCol,
        soleColor: '#090d16',
      },
    };
  }

  function generateRandomInventory() {
    const count = 2 + Math.floor(Math.random() * 4);
    const shuffled = [...RANDOM_ITEMS_POOL].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count).map((item) => ({ ...item }));
  }
  const VLNpcManager = {
    nextId: 100,

    init() {
      this.syncFactionsCatalog();
      this.registerFactionDocInspection();
      this.bindWorldLoop();
    },

    // Синхронизируем расширенный каталог фракций с VLFactionSystem
    syncFactionsCatalog() {
      if (!window.VLFactionSystem) return;
      Object.values(FACTION_CATALOG).forEach((fc) => {
        if (!VLFactionSystem.factions[fc.id]) {
          VLFactionSystem.factions[fc.id] = {
            id: fc.id,
            name: fc.name,
            badgeColor: fc.badgeColor,
            hasEpaulettes: fc.hasEpaulettes,
            rank1Uniform: fc.uniform,
            departments: [fc.defaultDept, 'Руководство'],
            rankPermissions: {
              1: {},
              8: { warn_give: true, warn_remove: true, change_dept: true },
              9: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, change_epaulettes: true },
              10: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, change_epaulettes: true, dismiss: true },
            },
          };
        }
      });
    },

    // Добавляем в меню взаимодействия с NPC просмотр всех его 3D-документов
    registerFactionDocInspection() {
      if (!window.VLFactionSystem || typeof VLFactionSystem.registerFactionAction !== 'function') return;
      Object.keys(FACTION_CATALOG).forEach((fid) => {
        VLFactionSystem.registerFactionAction(fid, {
          id: 'inspect_passport_3d',
          label: 'Посмотреть паспорт',
          color: '#2563EB',
          icon: 'passport',
          onSelect: (target) => {
            if (window.VLDocuments) {
              VLDocuments.openFor(target, 'passport');
            }
          },
        });
        VLFactionSystem.registerFactionAction(fid, {
          id: 'inspect_licenses_3d',
          label: 'Посмотреть лицензии',
          color: '#8B5CF6',
          icon: 'licenses',
          onSelect: (target) => {
            if (window.VLDocuments) {
              VLDocuments.openFor(target, 'licenses');
            }
          },
        });
      });
    },

    // Подбор строго уникального имени и фамилии без повторов среди всех NPC и игрока
    pickUniqueFullName(isFemale) {
      const used = new Set();
      if (window.VLCore?.player?.shortName) used.add(window.VLCore.player.shortName.toLowerCase());
      if (window.VLCharacters && Array.isArray(VLCharacters.npcs)) {
        VLCharacters.npcs.forEach((n) => {
          if (n.name) used.add(n.name.toLowerCase());
        });
      }

      const firstPool = isFemale ? FEMALE_FIRST_NAMES : MALE_FIRST_NAMES;
      const lastPool = isFemale ? FEMALE_LAST_NAMES : MALE_LAST_NAMES;

      for (let attempt = 0; attempt < 150; attempt++) {
        const fn = firstPool[Math.floor(Math.random() * firstPool.length)];
        const ln = lastPool[Math.floor(Math.random() * lastPool.length)];
        const candidate = `${fn} ${ln}`;
        if (!used.has(candidate.toLowerCase())) {
          return candidate;
        }
      }

      return `${firstPool[0]} ${lastPool[0]} #${this.nextId}`;
    },

    spawnBot({ genderMode, customName } = {}) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return null;
      const p = window.VLCore?.player || { x: 0, y: 0 };

      let isFemale = false;
      if (genderMode === 'female') isFemale = true;
      else if (genderMode === 'male') isFemale = false;
      else isFemale = Math.random() < 0.45;

      const fullName = customName && customName.trim()
        ? customName.trim()
        : this.pickUniqueFullName(isFemale);

      const id = this.nextId++;
      const angle = Math.random() * Math.PI * 2;
      const radius = 58 + Math.random() * 64;
      const spawnX = Math.round((p.x || 0) + Math.cos(angle) * radius);
      const spawnY = Math.round((p.y || 0) + Math.sin(angle) * radius);

      const civAppearance = generateRandomAppearance(isFemale);
      const dirs = ['down', 'left', 'right', 'up'];

      const npc = {
        id,
        name: fullName,
        shortName: fullName,
        gender: isFemale ? 'Женский' : 'Мужской',
        age: 19 + Math.floor(Math.random() * 28),
        x: spawnX,
        y: spawnY,
        z: 0,
        dir: dirs[Math.floor(Math.random() * dirs.length)],
        health: 100,
        cash: 800 + Math.floor(Math.random() * 14000),
        bank: 4000 + Math.floor(Math.random() * 55000),
        inventory: generateRandomInventory(),
        factionId: null,
        factionName: null,
        factionRank: 0,
        factionRankTitle: null,
        factionDept: null,
        factionWarns: 0,
        badge: 'Гражданин',
        badgeColor: '#475569',
        civilianAppearance: JSON.parse(JSON.stringify(civAppearance)),
        appearance: civAppearance,
        // Параметры живого ИИ-поведения
        aiState: 'idle',
        aiTimer: 1.5 + Math.random() * 3.5,
        aiTargetX: spawnX,
        aiTargetY: spawnY,
        walkPhase: Math.random() * 6,
        isMoving: false,
      };

      // Создаём полный пакет реалистичных 3D-документов (паспорт, медкарта, трудовая и рандомный набор лицензий)
      if (window.VLDocuments && typeof VLDocuments.ensureEntityDocs === 'function') {
        VLDocuments.ensureEntityDocs(npc);
      }

      VLCharacters.npcs.push(npc);
      return npc;
    },

    removeBots(targetId) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return 0;
      if (targetId === null || targetId === undefined) {
        const count = VLCharacters.npcs.length;
        VLCharacters.npcs.length = 0;
        if (window.VLRadial && VLRadial.selectedTarget) {
          VLRadial.clearTargetHighlight();
        }
        return count;
      }

      const numId = Number(targetId);
      const before = VLCharacters.npcs.length;
      VLCharacters.npcs = VLCharacters.npcs.filter((n) => Number(n.id) !== numId);
      if (window.VLRadial && VLRadial.selectedTarget && Number(VLRadial.selectedTarget.id) === numId) {
        VLRadial.clearTargetHighlight();
      }
      return before - VLCharacters.npcs.length;
    },

    setBotFaction(botId, factionKey, rankNum) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return { ok: false, msg: 'Список ботов пуст.' };
      const bot = VLCharacters.npcs.find((n) => Number(n.id) === Number(botId));
      if (!bot) return { ok: false, msg: `Бот с ID ${botId} не найден.` };

      const key = String(factionKey || '').toLowerCase();
      if (key === '0' || key === 'none' || key === 'гражданин') {
        if (window.VLFactionSystem) {
          VLFactionSystem.dismissMember(bot, 'Переведён в гражданские');
        } else {
          bot.factionId = null;
          bot.factionName = null;
          bot.factionRank = 0;
          bot.badge = 'Гражданин';
          bot.badgeColor = '#475569';
          if (bot.civilianAppearance) bot.appearance = JSON.parse(JSON.stringify(bot.civilianAppearance));
        }
        return { ok: true, msg: `Бот ${bot.name} [ID ${bot.id}] теперь Гражданин.` };
      }

      const fc = FACTION_CATALOG[key];
      if (!fc) {
        return {
          ok: false,
          msg: `Неизвестная фракция. Доступно: 0 (гражданин), ${Object.keys(FACTION_CATALOG).join(', ')}`,
        };
      }

      const rank = Math.max(1, Math.min(10, Number(rankNum) || 1));
      if (!bot.civilianAppearance && bot.appearance) {
        bot.civilianAppearance = JSON.parse(JSON.stringify(bot.appearance));
      }

      bot.factionId = fc.id;
      bot.factionName = fc.name;
      bot.factionRank = rank;
      bot.factionRankTitle = fc.ranks[rank] || `${rank} ранг`;
      bot.factionDept = fc.defaultDept;
      bot.factionWarns = 0;
      bot.badge = fc.name;
      bot.badgeColor = fc.badgeColor;

      if (window.VLOutfits && VLOutfits.presets[fc.uniform]) {
        bot.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[fc.uniform]));
      }

      if (window.VLDocuments) {
        const docs = VLDocuments.ensureEntityDocs(bot);
        docs.worklog.records.unshift({
          org: fc.name,
          rank: bot.factionRankTitle,
          hireDate: '01.01.2027',
          fireDate: null,
          duration: '1 дн.',
          reason: null,
        });
      }

      return {
        ok: true,
        msg: `Бот ${bot.name} [ID ${bot.id}] назначен во фракцию «${fc.name}» на ${rank} ранг (${bot.factionRankTitle}).`,
      };
    },

    // Живое прогулочное поведение NPC на улицах Владивостока
    updateNpcs(dt) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return;
      const stepDt = Math.min(0.1, dt || 0.016);

      VLCharacters.npcs.forEach((npc) => {
        // Если бот выбран в круговом меню — он вежливо стоит и ждёт окончания взаимодействия
        if (window.VLRadial && VLRadial.selectedTarget === npc) {
          npc.isMoving = false;
          return;
        }

        npc.aiTimer = (npc.aiTimer || 0) - stepDt;
        if (npc.aiState === 'idle') {
          npc.isMoving = false;
          if (npc.aiTimer <= 0) {
            npc.aiState = 'walk';
            npc.aiTimer = 2.0 + Math.random() * 3.5;
            const ang = Math.random() * Math.PI * 2;
            const dist = 45 + Math.random() * 110;
            npc.aiTargetX = (npc.x || 0) + Math.cos(ang) * dist;
            npc.aiTargetY = (npc.y || 0) + Math.sin(ang) * dist;
          }
        } else {
          const dx = npc.aiTargetX - (npc.x || 0);
          const dy = npc.aiTargetY - (npc.y || 0);
          const dist = Math.hypot(dx, dy);

          if (dist < 6 || npc.aiTimer <= 0) {
            npc.aiState = 'idle';
            npc.isMoving = false;
            npc.aiTimer = 2.5 + Math.random() * 4.5;
          } else {
            const speed = 52;
            const vx = (dx / dist) * speed;
            const vy = (dy / dist) * speed;
            npc.x += vx * stepDt;
            npc.y += vy * stepDt;
            npc.isMoving = true;
            npc.walkPhase = (npc.walkPhase || 0) + stepDt * 7.5;

            if (Math.abs(dx) > Math.abs(dy)) {
              npc.dir = dx < 0 ? 'left' : 'right';
            } else {
              npc.dir = dy < 0 ? 'up' : 'down';
            }
          }
        }
      });
    },

    bindWorldLoop() {
      if (window.VLBus) {
        VLBus.on('world:updated', ({ dt }) => this.updateNpcs(dt));
      }
    },
  };
  // Железобетонная блокировка и точное форматирование /r, /d и /gov на уровне VLChat и всех вкладок
  function installStrictRadioGuard() {
    if (!window.VLChat) {
      setTimeout(installStrictRadioGuard, 80);
      return;
    }

    const denyNoFaction = () => {
      VLChat.addMessage('[Система] Не доступно', '#EF4444');
    };

    const formatRadioLine = (text) => {
      const p = window.VLCore?.player;
      const org = p.factionName || 'Организация';
      const name = p.shortName || 'Денис Вишневский';
      const rankTitle = p.factionRankTitle || `Ранг ${p.factionRank || 1}`;
      const dept = p.factionDept || 'Основной отдел';
      return `[R] [${org}] ${name}, ${rankTitle} (${dept}): ${text}`;
    };

    const formatDepLine = (text) => {
      const p = window.VLCore?.player;
      const org = p.factionName || 'Организация';
      const name = p.shortName || 'Денис Вишневский';
      return `[D] [${org}] ${name}: ${text}`;
    };

    // Перехватываем отправку из поля ввода чата (работает и для команд /r /d /gov, и для выбранных вкладок чата!)
    const origSubmit = VLChat.submitInput.bind(VLChat);
    VLChat.submitInput = function () {
      const input = document.getElementById('vl-chat-input');
      if (!input) return origSubmit();

      const raw = input.value.trim();
      if (!raw) return origSubmit();

      const p = window.VLCore?.player;
      const hasFaction = Boolean(p && p.factionId);
      const tab = String(this.activeTab || '').toLowerCase();

      // 1. Проверка прямых команд /r, /d, /gov
      if (/^\/(r|к)(\s|$)/i.test(raw)) {
        input.value = '';
        this.closeInput();
        if (!hasFaction) return denyNoFaction();
        const msg = raw.replace(/^\/(r|к)\s*/i, '').trim();
        if (msg) this.addMessage(formatRadioLine(msg), '#4ADE80');
        return;
      }

      if (/^\/(d|в)(\s|$)/i.test(raw)) {
        input.value = '';
        this.closeInput();
        if (!hasFaction) return denyNoFaction();
        const msg = raw.replace(/^\/(d|в)\s*/i, '').trim();
        if (msg) this.addMessage(formatDepLine(msg), '#38BDF8');
        return;
      }

      if (/^\/gov(\s|$)/i.test(raw)) {
        input.value = '';
        this.closeInput();
        if (!hasFaction) return denyNoFaction();
        const msg = raw.replace(/^\/gov\s*/i, '').trim();
        if (msg) this.addMessage(msg, '#1E40AF');
        return;
      }

      // 2. Проверка вкладок чата (если пользователь переключил канал на Рацию, Департамент или Гос. волну)
      if (!raw.startsWith('/')) {
        if (tab === 'radio' || tab === 'faction' || tab === 'r') {
          input.value = '';
          this.closeInput();
          if (!hasFaction) return denyNoFaction();
          this.addMessage(formatRadioLine(raw), '#4ADE80');
          return;
        }
        if (tab === 'dep' || tab === 'department' || tab === 'd') {
          input.value = '';
          this.closeInput();
          if (!hasFaction) return denyNoFaction();
          this.addMessage(formatDepLine(raw), '#38BDF8');
          return;
        }
        if (tab === 'gov' || tab === 'state') {
          input.value = '';
          this.closeInput();
          if (!hasFaction) return denyNoFaction();
          this.addMessage(raw, '#1E40AF');
          return;
        }
      }

      return origSubmit();
    };
  }
  function registerNpcAndAdminCommands() {
    if (!window.VLCommands) {
      setTimeout(registerNpcAndAdminCommands, 80);
      return;
    }

    // 1. /ap — Вывод ВСЕХ команд проекта + автоматическое подхватывание всех будущих команд
    VLCommands.register('/ap', '', 'Показать полный список всех команд', (args, chat) => {
      const reg = VLCommands.registry || {};
      const entries = Object.values(reg);
      chat.addMessage(`=== ВСЕ КОМАНДЫ ПРОЕКТА (${entries.length}) ===`, '#FACC15');

      // Группируем по 4 команды в строку для компактного и читаемого вывода в чат
      const uniqueCmds = [];
      const seenDesc = new Set();
      entries.forEach((item) => {
        const line = `${item.cmd}${item.usage ? ' ' + item.usage : ''} — ${item.desc}`;
        if (!seenDesc.has(line)) {
          seenDesc.add(line);
          uniqueCmds.push(line);
        }
      });

      uniqueCmds.forEach((line) => {
        chat.addMessage(`• ${line}`, '#E2E8F0');
      });
    });

    // 2. /bot [муж|жен] [Имя Фамилия] — спавн живого NPC с уникальными данными
    VLCommands.register('/bot', '[муж|жен] [Имя Фамилия]', 'Создать живого NPC с одеждой, документами и инвентарём', (args, chat) => {
      let genderMode = 'random';
      let nameParts = [...args];

      if (nameParts.length > 0) {
        const firstArg = nameParts[0].toLowerCase();
        if (firstArg === 'муж' || firstArg === 'м' || firstArg === 'male') {
          genderMode = 'male';
          nameParts.shift();
        } else if (firstArg === 'жен' || firstArg === 'ж' || firstArg === 'female') {
          genderMode = 'female';
          nameParts.shift();
        }
      }

      const customName = nameParts.join(' ').trim();
      const npc = VLNpcManager.spawnBot({ genderMode, customName });
      if (!npc) return;

      chat.addMessage(
        `[NPC] Заспавнен: ${npc.name} [ID ${npc.id}] | Пол: ${npc.gender} | Наличные: ${npc.cash.toLocaleString('ru-RU')} ₽ | Предметов: ${npc.inventory.length}`,
        '#34D399'
      );
    });

    // 3. /botsp [ID] — удалить всех ботов или конкретного бота по ID
    VLCommands.register('/botsp', '[ID]', 'Удалить всех ботов или бота по ID', (args, chat) => {
      if (!args.length) {
        const removed = VLNpcManager.removeBots(null);
        chat.addMessage(`[NPC] Удалено всех ботов с карты: ${removed}.`, '#F87171');
      } else {
        const id = Number(args[0]);
        const removed = VLNpcManager.removeBots(id);
        if (removed > 0) {
          chat.addMessage(`[NPC] Бот с ID ${id} удалён.`, '#F87171');
        } else {
          chat.addMessage(`[NPC] Бот с ID ${args[0]} не найден.`, '#EF4444');
        }
      }
    });

    // 4. /botfrac [ID] [фракция|0] [ранг] — назначить бота во фракцию или сделать гражданином (0)
    VLCommands.register('/botfrac', '[ID] [фракция|0] [ранг]', 'Назначить бота во фракцию (0 — гражданин)', (args, chat) => {
      if (args.length < 2) {
        chat.addMessage('[Система] Использование: /botfrac [ID] [фракция|0] [ранг]', '#FBBF24');
        return;
      }
      const res = VLNpcManager.setBotFaction(args[0], args[1], args[2] || 1);
      chat.addMessage(`[NPC] ${res.msg}`, res.ok ? '#38BDF8' : '#EF4444');
    });

    // 5. Временная команда /setfrac для выдачи себе фракции и статуса (например: /setfrac mvd 10 Генерал-майор ППС)
    VLCommands.register('/setfrac', '[фракция|none] [ранг] [Должность] [Отдел]', 'Временно выдать себе фракцию и статус', (args, chat) => {
      const p = window.VLCore?.player;
      if (!p) return;

      const key = (args[0] || '').toLowerCase();
      if (!key || key === 'none' || key === '0') {
        p.factionId = null;
        p.factionName = null;
        p.factionRank = 0;
        p.factionRankTitle = null;
        p.factionDept = null;
        p.statusBadge = 'Гражданин';
        p.statusBadgeColor = '#475569';
        if (window.VLOutfits) {
          p.appearance = JSON.parse(JSON.stringify(VLOutfits.presets.start));
        }
        chat.addMessage('[Система] Вы вернули статус «Гражданин» и гражданскую одежду.', '#94A3B8');
        return;
      }

      const fc = FACTION_CATALOG[key];
      if (!fc) {
        chat.addMessage(`[Система] Доступные коды фракций: none, ${Object.keys(FACTION_CATALOG).join(', ')}`, '#FBBF24');
        return;
      }

      const rank = Math.max(1, Math.min(10, Number(args[1]) || 1));
      const customRankTitle = args[2] ? args[2].replace(/_/g, ' ') : (fc.ranks[rank] || `${rank} ранг`);
      const customDept = args[3] ? args[3].replace(/_/g, ' ') : fc.defaultDept;

      p.factionId = fc.id;
      p.factionName = fc.name;
      p.factionRank = rank;
      p.factionRankTitle = customRankTitle;
      p.factionDept = customDept;
      p.statusBadge = fc.playerStatus;
      p.statusBadgeColor = fc.badgeColor;

      if (window.VLOutfits && VLOutfits.presets[fc.uniform]) {
        p.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[fc.uniform]));
      }

      if (window.VLDocuments) {
        const docs = VLDocuments.ensureEntityDocs(p);
        docs.worklog.records.unshift({
          org: fc.name,
          rank: customRankTitle,
          hireDate: '01.01.2027',
          fireDate: null,
          duration: '1 дн.',
          reason: null,
        });
      }

      chat.addMessage(
        `[Система] Статус обновлён: «${fc.playerStatus}» (${fc.name} | ${customRankTitle} | Отдел: ${customDept}).`,
        '#38BDF8'
      );
    });
  }
  window.VL_FACTION_CATALOG = FACTION_CATALOG;
  window.VLNpcManager = VLNpcManager;

  function bootNpcSystem() {
    VLNpcManager.init();
    installStrictRadioGuard();
    registerNpcAndAdminCommands();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootNpcSystem);
  } else {
    bootNpcSystem();
  }
})();
