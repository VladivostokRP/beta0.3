(function () {
  'use strict';

  const FACTION_CATALOG = {
    mvd: {
      id: 'mvd', name: 'МВД России', playerStatus: 'Сотрудник МВД', badgeColor: '#2563eb',
      hasEpaulettes: true, uniform: 'mvd', defaultDept: 'ППС',
      ranks: { 1: 'Рядовой полиции', 2: 'Младший сержант', 3: 'Сержант полиции', 4: 'Старшина полиции', 5: 'Лейтенант полиции', 6: 'Старший лейтенант', 7: 'Капитан полиции', 8: 'Майор полиции', 9: 'Подполковник полиции', 10: 'Генерал-майор полиции' },
    },
    dps: {
      id: 'dps', name: 'ДПС ГИБДД', playerStatus: 'Инспектор ДПС', badgeColor: '#0284c7',
      hasEpaulettes: true, uniform: 'dps', defaultDept: 'ОБ ДПС',
      ranks: { 1: 'Инспектор ДПС', 2: 'Младший сержант ДПС', 3: 'Сержант ДПС', 4: 'Старшина ДПС', 5: 'Лейтенант ДПС', 6: 'Старший лейтенант ДПС', 7: 'Капитан ДПС', 8: 'Майор ДПС', 9: 'Подполковник ДПС', 10: 'Начальник УГИБДД' },
    },
    smp: {
      id: 'smp', name: 'СМП Владивосток', playerStatus: 'Сотрудник МЗ', badgeColor: '#dc2626',
      hasEpaulettes: false, uniform: 'medic', defaultDept: 'Скорая помощь',
      ranks: { 1: 'Интерн', 2: 'Фельдшер', 3: 'Врач-терапевт', 4: 'Врач-травматолог', 5: 'Врач-хирург', 6: 'Старший врач', 7: 'Заведующий отделением', 8: 'Зам. главврача', 9: 'Главный врач', 10: 'Министр здравоохранения' },
    },
    fsb: {
      id: 'fsb', name: 'ФСБ России', playerStatus: 'Сотрудник ФСБ', badgeColor: '#1e293b',
      hasEpaulettes: true, uniform: 'mvd', defaultDept: 'Управление «А»',
      ranks: { 1: 'Стажёр ФСБ', 2: 'Младший оперуполномоченный', 3: 'Оперуполномоченный', 4: 'Старший оперуполномоченный', 5: 'Лейтенант ФСБ', 6: 'Капитан ФСБ', 7: 'Майор ФСБ', 8: 'Подполковник ФСБ', 9: 'Полковник ФСБ', 10: 'Генерал-майор ФСБ' },
    },
    gov: {
      id: 'gov', name: 'Правительство ПК', playerStatus: 'Сотрудник Правительства', badgeColor: '#4f46e5',
      hasEpaulettes: false, uniform: 'start', defaultDept: 'Аппарат Губернатора',
      ranks: { 1: 'Стажёр', 2: 'Секретарь', 3: 'Охранник', 4: 'Начальник охраны', 5: 'Адвокат', 6: 'Ревизор', 7: 'Депутат', 8: 'Министр', 9: 'Вице-губернатор', 10: 'Губернатор' },
    },
    army: {
      id: 'army', name: 'Вооружённые Силы', playerStatus: 'Военнослужащий', badgeColor: '#15803d',
      hasEpaulettes: true, uniform: 'mvd', defaultDept: 'Мотострелковый батальон',
      ranks: { 1: 'Рядовой', 2: 'Ефрейтор', 3: 'Сержант', 4: 'Прапорщик', 5: 'Лейтенант', 6: 'Капитан', 7: 'Майор', 8: 'Подполковник', 9: 'Полковник', 10: 'Генерал армии' },
    },
    fsin: {
      id: 'fsin', name: 'ФСИН России', playerStatus: 'Сотрудник ФСИН', badgeColor: '#475569',
      hasEpaulettes: true, uniform: 'mvd', defaultDept: 'Отдел охраны',
      ranks: { 1: 'Младший инспектор', 2: 'Сержант внутренней службы', 3: 'Прапорщик вн. службы', 4: 'Лейтенант вн. службы', 5: 'Старший лейтенант', 6: 'Капитан вн. службы', 7: 'Майор вн. службы', 8: 'Подполковник вн. службы', 9: 'Полковник вн. службы', 10: 'Начальник УФСИН' },
    },
    trk: {
      id: 'trk', name: 'ТРК «Приморье»', playerStatus: 'Сотрудник ТРК', badgeColor: '#9333ea',
      hasEpaulettes: false, uniform: 'start', defaultDept: 'Редакция новостей',
      ranks: { 1: 'Стажёр редакции', 2: 'Корреспондент', 3: 'Радиоведущий', 4: 'Телеведущий', 5: 'Оператор', 6: 'Редактор эфира', 7: 'Продюсер', 8: 'Зам. директора ТРК', 9: 'Главный редактор', 10: 'Директор ТРК' },
    },
  };

  const MALE_FIRST_NAMES = ['Артём', 'Максим', 'Кирилл', 'Илья', 'Роман', 'Егор', 'Никита', 'Дмитрий', 'Александр', 'Михаил', 'Андрей', 'Сергей', 'Алексей', 'Владислав', 'Тимур', 'Руслан', 'Станислав', 'Олег', 'Павел', 'Константин', 'Глеб', 'Матвей', 'Ярослав'];
  const MALE_LAST_NAMES = ['Соколов', 'Ковалёв', 'Волков', 'Морозов', 'Лебедев', 'Новиков', 'Петров', 'Смирнов', 'Васильев', 'Зайцев', 'Павлов', 'Семёнов', 'Голубев', 'Виноградов', 'Богданов', 'Воробьёв', 'Фёдоров', 'Михайлов', 'Беляев', 'Тарасов', 'Белов', 'Комаров'];
  const FEMALE_FIRST_NAMES = ['Анна', 'Ксения', 'Дарья', 'Алина', 'Виктория', 'Полина', 'Екатерина', 'Мария', 'София', 'Валерия', 'Анастасия', 'Елизавета', 'Кристина', 'Вероника', 'Ольга', 'Татьяна', 'Юлия', 'Наталья', 'Диана', 'Милана', 'Арина', 'Ульяна'];
  const FEMALE_LAST_NAMES = ['Соколова', 'Ковалёва', 'Волкова', 'Морозова', 'Лебедева', 'Новикова', 'Петрова', 'Смирнова', 'Васильева', 'Зайцева', 'Павлова', 'Семёнова', 'Голубева', 'Виноградова', 'Богданова', 'Воробьёва', 'Фёдорова', 'Михайлова', 'Беляева', 'Тарасова', 'Белова', 'Комарова'];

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

  const NAME_ALIASES = {
    'артём': ['артем', 'тёма', 'тема', 'тёмочка', 'темочка', 'артёмка', 'артемка'],
    'максим': ['макс', 'максимка', 'максимушка'],
    'кирилл': ['киря', 'кирюха', 'кирюша'],
    'илья': ['илюха', 'илюша', 'ильич'],
    'роман': ['рома', 'ромка', 'романчик'],
    'егор': ['егорка', 'егорушка'],
    'никита': ['никитос', 'никитка', 'ник'],
    'дмитрий': ['дима', 'димон', 'димка', 'димасик'],
    'александр': ['саша', 'саня', 'санек', 'санёк', 'шурик', 'алекс'],
    'михаил': ['миша', 'мишаня', 'мишка'],
    'андрей': ['андрюша', 'андрюха', 'андрейка'],
    'сергей': ['серёга', 'серега', 'серёжа', 'сережа'],
    'алексей': ['лёша', 'леша', 'лёха', 'леха', 'алёша'],
    'владислав': ['влад', 'владик', 'владос'],
    'тимур': ['тима', 'тимурчик'],
    'руслан': ['рус', 'русик'],
    'станислав': ['стас', 'стасик'],
    'олег': ['олежа', 'олегыч'],
    'павел': ['паша', 'пашка', 'павлик'],
    'константин': ['костя', 'костян', 'костик'],
    'глеб': ['глебка', 'глебушка'],
    'матвей': ['мотвей', 'матвейка', 'мотя'],
    'ярослав': ['ярик', 'ярославчик'],
    'анна': ['аня', 'анюта', 'анютка', 'анечка'],
    'ксения': ['ксюша', 'ксюха', 'ксюшенька', 'ксю'],
    'дарья': ['даша', 'дашуля', 'дашка', 'дашенька'],
    'алина': ['алинка', 'алиночка', 'аля'],
    'виктория': ['вика', 'викуля', 'виктоша'],
    'полина': ['поля', 'полинка', 'полиночка'],
    'екатерина': ['катя', 'катюша', 'катюха', 'катенька'],
    'мария': ['маша', 'машуля', 'машенька', 'машка'],
    'софия': ['соня', 'софа', 'сонечка', 'софья'],
    'валерия': ['лера', 'лерочка', 'лерка'],
    'анастасия': ['настя', 'настюша', 'настенька', 'настюха'],
    'елизавета': ['лиза', 'лизочка', 'лизка'],
    'кристина': ['крис', 'кристинка', 'кристиночка'],
    'вероника': ['ника', 'верочка', 'ничка'],
    'ольга': ['оля', 'оленька', 'олька'],
    'татьяна': ['таня', 'танюша', 'танечка'],
    'юлия': ['юля', 'юленька', 'юлька'],
    'наталья': ['наташа', 'наташенька', 'натаха'],
    'диана': ['дианка', 'дианочка', 'ди'],
    'милана': ['мила', 'миланка', 'миланочка'],
    'арина': ['ариша', 'аринка', 'ариночка'],
    'ульяна': ['уля', 'ульянка', 'ульяночка'],
  };

  const SURNAME_NICKNAMES = {
    'соколов': ['сокол', 'соколик'],
    'ковалёв': ['коваль', 'ковалев'],
    'волков': ['волк', 'волчара'],
    'морозов': ['мороз'],
    'лебедев': ['лебедь'],
    'новиков': ['новик'],
    'зайцев': ['заяц', 'зайка'],
    'воробьёв': ['воробей', 'воробьев'],
    'голубев': ['голубь'],
    'медведев': ['медведь'],
    'белов': ['белый'],
    'комаров': ['комар'],
    'тарасов': ['тарас'],
    'беляев': ['беляй'],
    'богданов': ['богдан'],
    'виноградов': ['виноград'],
    'фёдоров': ['федоров', 'федя'],
  };

  function normalizeText(str) {
    return String(str || '').toLowerCase().replace(/ё/g, 'е').trim();
  }

  function buildEntityCallAliases(npc) {
    const aliases = new Set();
    const full = normalizeText(npc._realName || npc.name);
    if (!full) return aliases;
    aliases.add(full);

    const parts = full.split(/\s+/);
    const first = parts[0] || '';
    const last = parts[1] || '';

    if (first) {
      aliases.add(first);
      if (first.length >= 4) aliases.add(first.slice(0, -1));
      Object.entries(NAME_ALIASES).forEach(([base, list]) => {
        const normBase = normalizeText(base);
        if (normBase === first || list.some((a) => normalizeText(a) === first)) {
          aliases.add(normBase);
          list.forEach((a) => {
            const na = normalizeText(a);
            aliases.add(na);
            if (na.length >= 4) aliases.add(na.slice(0, -1));
          });
        }
      });
    }

    if (last) {
      aliases.add(last);
      const baseMale = last.replace(/(ова|ева|ина|ая)$/i, (m) => (m === 'ая' ? 'ий' : m.slice(0, -1)));
      aliases.add(baseMale);
      if (baseMale.length >= 4) aliases.add(baseMale.slice(0, -1));
      const nicks = SURNAME_NICKNAMES[baseMale] || SURNAME_NICKNAMES[last] || [];
      nicks.forEach((n) => aliases.add(normalizeText(n)));
    }

    return aliases;
  }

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
      head: Math.random() < 0.55 ? { type: 'beanie', color: hatCol, trimColor: '#0f172a' } : { type: 'none' },
      top: { type: 'hoodie', color: topCol, accentColor: '#0f172a', sleeveColor: topCol },
      legs: { type: 'adidas_pants', color: Math.random() < 0.7 ? '#181c22' : '#1e293b', stripeColor: Math.random() < 0.65 ? '#f4f7fb' : null },
      feet: { type: 'winter_boots', color: bootCol, soleColor: '#090d16' },
    };
  }

  function generateRandomInventory() {
    const count = 2 + Math.floor(Math.random() * 4);
    const shuffled = [...RANDOM_ITEMS_POOL].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count).map((item) => ({ ...item }));
  }

  function num(val, fallback) {
    const n = Number(val);
    return Number.isFinite(n) ? n : fallback;
  }
  const VLWorldUpdate = {
    worldBounds: {
      topSidewalkY: -95,
      roadTopY: -28,
      roadBottomY: 112,
      bottomSidewalkY: 175,
    },

    init() {
      this.patchWorldRenderer();
      this.enforceWorldWalkBounds();
    },

    patchWorldRenderer() {
      if (!window.VLWorld || typeof VLWorld.render !== 'function') {
        setTimeout(() => this.patchWorldRenderer(), 80);
        return;
      }

      const self = this;
      VLWorld.render = function (...args) {
        // Универсальный разбор аргументов вызова из core.js (объект кадра или позиционные параметры)
        let ctx = null;
        let width = window.innerWidth || 1280;
        let height = window.innerHeight || 720;
        let camX = num(window.VLCore?.camera?.x ?? window.VLCore?.player?.x, 0);
        let camY = num(window.VLCore?.camera?.y ?? window.VLCore?.player?.y, 0);
        let anchorScreenY = Math.round(height * 0.58);

        if (args[0] && typeof args[0].createLinearGradient === 'function') {
          ctx = args[0];
          width = num(args[1], width);
          height = num(args[2], height);
          camX = num(args[3], camX);
          camY = num(args[4], camY);
          anchorScreenY = num(args[5], anchorScreenY);
        } else if (args[0] && typeof args[0] === 'object') {
          const f = args[0];
          ctx = f.ctx || window.VLCore?.ctx;
          width = num(f.width, width);
          height = num(f.height, height);
          camX = num(f.camX, camX);
          camY = num(f.camY, camY);
          anchorScreenY = num(f.anchorScreenY, anchorScreenY);
        } else {
          ctx = window.VLCore?.ctx || document.querySelector('canvas')?.getContext('2d');
        }

        if (!ctx || typeof ctx.createLinearGradient !== 'function') return;

        const b = self.worldBounds;
        const hour = num(window.VLTime?.hour, 12);
        const isNight = hour >= 21 || hour < 6;
        const isSunset = (hour >= 18 && hour < 21) || (hour >= 6 && hour < 8);

        // 1. Небо (откреплено от камеры — плавно сдвигается по мировому camY)
        const skyOffsetY = Math.max(-140, Math.min(180, -camY * 0.45));
        const y0 = num(skyOffsetY, 0);
        const y1 = num(height * 0.72 + skyOffsetY, 500);
        const skyGrad = ctx.createLinearGradient(0, y0, 0, y1);
        if (isNight) {
          skyGrad.addColorStop(0, '#040916');
          skyGrad.addColorStop(1, '#0f1d38');
        } else if (isSunset) {
          skyGrad.addColorStop(0, '#1e1b4b');
          skyGrad.addColorStop(0.55, '#7c2d12');
          skyGrad.addColorStop(1, '#f59e0b');
        } else {
          skyGrad.addColorStop(0, '#1d4ed8');
          skyGrad.addColorStop(0.65, '#3b82f6');
          skyGrad.addColorStop(1, '#93c5fd');
        }
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, height);

        const horizonScreenY = Math.round(anchorScreenY + (b.topSidewalkY - camY));

        // 2. Дальние сопки и силуэты зданий Владивостока (привязаны к мировым координатам)
        if (horizonScreenY > -180) {
          ctx.fillStyle = isNight ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.42)';
          for (let i = -2; i <= 6; i++) {
            const cx = ((i * 340 - camX * 0.18) % (width + 400));
            const drawX = cx < -150 ? cx + width + 400 : cx;
            const cy = horizonScreenY - 125 + (i % 2) * 28;
            if (isNight) {
              ctx.fillRect(drawX, cy, 2, 2);
              ctx.fillRect(drawX + 64, cy + 14, 2, 2);
            } else {
              ctx.beginPath();
              ctx.ellipse(drawX, cy, 58, 15, 0, 0, Math.PI * 2);
              ctx.ellipse(drawX + 34, cy - 5, 42, 13, 0, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          ctx.fillStyle = isNight ? '#0b1528' : '#4b6b58';
          ctx.beginPath();
          ctx.moveTo(0, horizonScreenY);
          for (let sx = 0; sx <= width + 160; sx += 160) {
            const worldWave = Math.sin((sx + camX * 0.25) * 0.0045) * 34;
            ctx.lineTo(sx, horizonScreenY - 46 - worldWave);
          }
          ctx.lineTo(width, horizonScreenY);
          ctx.closePath();
          ctx.fill();

          const blockW = 130;
          const startCol = Math.floor((camX * 0.65 - width / 2) / blockW) - 1;
          const endCol = startCol + Math.ceil(width / blockW) + 3;

          for (let col = startCol; col <= endCol; col++) {
            const seed = Math.abs(col * 97 + 13);
            const bHeight = 68 + (seed % 58);
            const bx = Math.round(width / 2 + col * blockW - camX * 0.65);
            const by = horizonScreenY - bHeight;

            ctx.fillStyle = isNight ? '#111827' : (col % 2 === 0 ? '#334155' : '#3f4e63');
            ctx.fillRect(bx + 4, by, blockW - 8, bHeight);

            ctx.fillStyle = isNight ? 'rgba(250, 204, 21, 0.72)' : 'rgba(186, 230, 253, 0.45)';
            for (let wy = by + 10; wy < horizonScreenY - 12; wy += 16) {
              for (let wx = bx + 14; wx < bx + blockW - 18; wx += 18) {
                if ((wx + wy + seed) % 3 !== 0) {
                  ctx.fillRect(wx, wy, 9, 9);
                }
              }
            }
          }
        }

        // 3. Компактный по высоте асфальт и тротуары
        const topSwScreenY = Math.round(anchorScreenY + (b.topSidewalkY - camY));
        const roadTopScreenY = Math.round(anchorScreenY + (b.roadTopY - camY));
        const roadBotScreenY = Math.round(anchorScreenY + (b.roadBottomY - camY));
        const botSwScreenY = Math.round(anchorScreenY + (b.bottomSidewalkY - camY));

        if (botSwScreenY < height) {
          const seaTop = Math.max(0, Math.min(height, botSwScreenY));
          const seaGrad = ctx.createLinearGradient(0, seaTop, 0, height);
          seaGrad.addColorStop(0, isNight ? '#071426' : '#1e3a8a');
          seaGrad.addColorStop(1, isNight ? '#030812' : '#172554');
          ctx.fillStyle = seaGrad;
          ctx.fillRect(0, botSwScreenY, width, height - botSwScreenY);
        }

        ctx.fillStyle = isNight ? '#27303f' : '#64748b';
        ctx.fillRect(0, topSwScreenY, width, roadTopScreenY - topSwScreenY);

        ctx.fillStyle = isNight ? '#161b24' : '#333b48';
        ctx.fillRect(0, roadTopScreenY, width, roadBotScreenY - roadTopScreenY);

        ctx.fillStyle = isNight ? '#27303f' : '#64748b';
        ctx.fillRect(0, roadBotScreenY, width, botSwScreenY - roadBotScreenY);

        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(0, roadTopScreenY - 3, width, 4);
        ctx.fillRect(0, roadBotScreenY - 1, width, 4);

        const midRoadY = Math.round((roadTopScreenY + roadBotScreenY) / 2);
        ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
        const dashStep = 76;
        const offsetDash = -((camX % dashStep) + dashStep) % dashStep;
        for (let dx = offsetDash - dashStep; dx < width + dashStep; dx += dashStep) {
          ctx.fillRect(Math.round(dx), midRoadY - 2, 38, 3);
        }

        const lampStep = 240;
        const lampOffset = -((camX % lampStep) + lampStep) % lampStep;
        for (let lx = lampOffset - lampStep; lx < width + lampStep; lx += lampStep) {
          const rx = Math.round(lx);
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(rx - 2, roadTopScreenY - 46, 4, 44);
          ctx.fillStyle = isNight ? '#fde047' : '#e2e8f0';
          ctx.fillRect(rx - 5, roadTopScreenY - 48, 10, 4);

          if (isNight) {
            const glow = ctx.createRadialGradient(rx, roadTopScreenY - 44, 2, rx, roadTopScreenY + 10, 68);
            glow.addColorStop(0, 'rgba(253, 224, 71, 0.28)');
            glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(rx, roadTopScreenY - 10, 68, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      };
    },

    enforceWorldWalkBounds() {
      const clampLoop = () => {
        const b = this.worldBounds;
        const p = window.VLCore?.player;
        if (p) {
          if (p.y < b.topSidewalkY + 8) p.y = b.topSidewalkY + 8;
          if (p.y > b.bottomSidewalkY - 6) p.y = b.bottomSidewalkY - 6;
        }
        if (window.VLCharacters && Array.isArray(VLCharacters.npcs)) {
          VLCharacters.npcs.forEach((npc) => {
            if (npc.y < b.topSidewalkY + 8) npc.y = b.topSidewalkY + 8;
            if (npc.y > b.bottomSidewalkY - 6) npc.y = b.bottomSidewalkY - 6;
          });
        }
        requestAnimationFrame(clampLoop);
      };
      requestAnimationFrame(clampLoop);
    },
  };
  const VLNpcManager = {
    nextId: 100,

    init() {
      this.syncFactionsCatalog();
      this.registerFactionDocInspection();
      this.startAiLoop();
    },

    syncFactionsCatalog() {
      if (!window.VLFactionSystem) return;
      Object.values(FACTION_CATALOG).forEach((fc) => {
        if (!VLFactionSystem.factions[fc.id]) {
          VLFactionSystem.factions[fc.id] = {
            id: fc.id, name: fc.name, badgeColor: fc.badgeColor, hasEpaulettes: fc.hasEpaulettes,
            rank1Uniform: fc.uniform, departments: [fc.defaultDept, 'Руководство'],
            rankPermissions: {
              1: {}, 8: { warn_give: true, warn_remove: true, change_dept: true },
              9: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, change_epaulettes: true },
              10: { invite: true, warn_give: true, warn_remove: true, promote: true, demote: true, change_uniform: true, change_dept: true, change_epaulettes: true, dismiss: true },
            },
          };
        }
      });
    },

    registerFactionDocInspection() {
      if (!window.VLFactionSystem || typeof VLFactionSystem.registerFactionAction !== 'function') return;
      Object.keys(FACTION_CATALOG).forEach((fid) => {
        VLFactionSystem.registerFactionAction(fid, {
          id: 'inspect_passport_3d', label: 'Посмотреть паспорт', color: '#2563EB', icon: 'passport',
          onSelect: (target) => { if (window.VLDocuments) VLDocuments.openFor(target, 'passport'); },
        });
        VLFactionSystem.registerFactionAction(fid, {
          id: 'inspect_licenses_3d', label: 'Посмотреть лицензии', color: '#8B5CF6', icon: 'licenses',
          onSelect: (target) => { if (window.VLDocuments) VLDocuments.openFor(target, 'licenses'); },
        });
      });
    },

    pickUniqueFullName(isFemale) {
      const usedFull = new Set();
      const usedSurnames = new Set();
      if (window.VLCore?.player?.shortName) usedFull.add(window.VLCore.player.shortName.toLowerCase());
      if (window.VLCharacters && Array.isArray(VLCharacters.npcs)) {
        VLCharacters.npcs.forEach((n) => {
          const rn = (n._realName || n.name || '').toLowerCase();
          if (rn) {
            usedFull.add(rn);
            const parts = rn.split(/\s+/);
            if (parts[1]) usedSurnames.add(parts[1]);
          }
        });
      }

      const firstPool = isFemale ? FEMALE_FIRST_NAMES : MALE_FIRST_NAMES;
      const lastPool = isFemale ? FEMALE_LAST_NAMES : MALE_LAST_NAMES;

      for (let attempt = 0; attempt < 120; attempt++) {
        const fn = firstPool[Math.floor(Math.random() * firstPool.length)];
        const ln = lastPool[Math.floor(Math.random() * lastPool.length)];
        const candidate = `${fn} ${ln}`;
        if (!usedFull.has(candidate.toLowerCase()) && !usedSurnames.has(ln.toLowerCase())) {
          return candidate;
        }
      }

      for (let attempt = 0; attempt < 150; attempt++) {
        const fn = firstPool[Math.floor(Math.random() * firstPool.length)];
        const ln = lastPool[Math.floor(Math.random() * lastPool.length)];
        const candidate = `${fn} ${ln}`;
        if (!usedFull.has(candidate.toLowerCase())) return candidate;
      }

      return `${firstPool[0]} ${lastPool[0]} #${this.nextId}`;
    },

    spawnBot({ genderMode, customName } = {}) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return null;
      const p = window.VLCore?.player || { x: 0, y: 0, z: 0 };
      const b = VLWorldUpdate.worldBounds;

      let isFemale = false;
      if (genderMode === 'female') isFemale = true;
      else if (genderMode === 'male') isFemale = false;
      else isFemale = Math.random() < 0.45;

      const fullName = customName && customName.trim() ? customName.trim() : this.pickUniqueFullName(isFemale);
      const id = this.nextId++;
      const spawnX = Math.round((p.x || 0) + (Math.random() < 0.5 ? -1 : 1) * (50 + Math.random() * 65));
      const spawnY = Math.round(Math.max(b.topSidewalkY + 14, Math.min(b.bottomSidewalkY - 12, (p.y || 0) + (Math.random() - 0.5) * 40)));

      const civAppearance = generateRandomAppearance(isFemale);
      const dirs = ['down', 'left', 'right', 'up'];

      const npc = {
        id, name: fullName, shortName: fullName,
        _realName: fullName, _realShortName: fullName,
        gender: isFemale ? 'Женский' : 'Мужской',
        age: 19 + Math.floor(Math.random() * 28),
        x: spawnX, y: spawnY, z: p.z || 0,
        dir: dirs[Math.floor(Math.random() * dirs.length)],
        health: 100,
        cash: 800 + Math.floor(Math.random() * 14000),
        bank: 4000 + Math.floor(Math.random() * 55000),
        inventory: generateRandomInventory(),
        factionId: null, factionName: null, factionRank: 0, factionRankTitle: null, factionDept: null, factionWarns: 0,
        badge: 'Гражданин', badgeColor: '#475569',
        civilianAppearance: JSON.parse(JSON.stringify(civAppearance)),
        appearance: civAppearance,
        aiState: 'walk', aiTimer: 2.0 + Math.random() * 3.0,
        aiTargetX: spawnX + (Math.random() < 0.5 ? -120 : 120),
        aiTargetY: spawnY,
        walkPhase: Math.random() * 6, isMoving: false, aiHold: false, aiFollow: false, aiComeToPlayer: false, isMasked: false,
      };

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
        if (window.VLRadial && VLRadial.selectedTarget) VLRadial.clearTargetHighlight();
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
          bot.factionId = null; bot.factionName = null; bot.factionRank = 0;
          bot.badge = 'Гражданин'; bot.badgeColor = '#475569';
          if (bot.civilianAppearance) bot.appearance = JSON.parse(JSON.stringify(bot.civilianAppearance));
        }
        return { ok: true, msg: `Бот ${bot._realName || bot.name} [ID ${bot.id}] теперь Гражданин.` };
      }

      const fc = FACTION_CATALOG[key];
      if (!fc) {
        return { ok: false, msg: `Неизвестная фракция. Доступно: 0 (гражданин), ${Object.keys(FACTION_CATALOG).join(', ')}` };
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
          org: fc.name, rank: bot.factionRankTitle, hireDate: '01.01.2027', fireDate: null, duration: '1 дн.', reason: null,
        });
      }

      return { ok: true, msg: `Бот ${bot._realName || bot.name} [ID ${bot.id}] назначен во фракцию «${fc.name}» на ${rank} ранг (${bot.factionRankTitle}).` };
    },

    updateNpcs(dt) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return;
      const stepDt = Math.min(0.1, dt || 0.016);
      const p = window.VLCore?.player;
      const b = VLWorldUpdate.worldBounds;

      VLCharacters.npcs.forEach((npc) => {
        if ((npc.aiFollow || npc.aiComeToPlayer) && p) {
          const dx = (p.x || 0) - (npc.x || 0);
          const dy = (p.y || 0) - (npc.y || 0);
          const dist = Math.hypot(dx, dy);

          if (dist > 44) {
            const speed = 84;
            npc.x += (dx / dist) * speed * stepDt;
            npc.y += (dy / dist) * speed * stepDt;
            npc.isMoving = true;
            npc.walkPhase = (npc.walkPhase || 0) + stepDt * 9;
            if (Math.abs(dx) > Math.abs(dy)) npc.dir = dx < 0 ? 'left' : 'right';
            else npc.dir = dy < 0 ? 'up' : 'down';
          } else {
            npc.isMoving = false;
            if (npc.aiComeToPlayer) {
              npc.aiComeToPlayer = false;
              npc.aiHold = true;
            }
          }
          return;
        }

        if (npc.aiHold || (window.VLRadial && VLRadial.selectedTarget === npc)) {
          npc.isMoving = false;
          return;
        }

        npc.aiTimer = (npc.aiTimer || 0) - stepDt;
        if (npc.aiState === 'idle') {
          npc.isMoving = false;
          if (npc.aiTimer <= 0) {
            npc.aiState = 'walk';
            npc.aiTimer = 2.5 + Math.random() * 4.0;
            const walkSidewalkY = Math.random() < 0.55
              ? (b.topSidewalkY + 22 + Math.random() * 26)
              : (b.roadBottomY + 14 + Math.random() * 26);
            npc.aiTargetX = (npc.x || 0) + (Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 180);
            npc.aiTargetY = walkSidewalkY;
          }
        } else {
          const dx = npc.aiTargetX - (npc.x || 0);
          const dy = npc.aiTargetY - (npc.y || 0);
          const dist = Math.hypot(dx, dy);

          if (dist < 6 || npc.aiTimer <= 0) {
            npc.aiState = 'idle';
            npc.isMoving = false;
            npc.aiTimer = 2.0 + Math.random() * 3.5;
          } else {
            const speed = 54;
            npc.x += (dx / dist) * speed * stepDt;
            npc.y += (dy / dist) * speed * stepDt;
            npc.isMoving = true;
            npc.walkPhase = (npc.walkPhase || 0) + stepDt * 7.5;

            if (Math.abs(dx) > Math.abs(dy)) npc.dir = dx < 0 ? 'left' : 'right';
            else npc.dir = dy < 0 ? 'up' : 'down';
          }
        }
      });
    },

    startAiLoop() {
      let lastT = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.1, (now - lastT) / 1000);
        lastT = now;
        this.updateNpcs(dt);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
  };

  const VLMaskSystem = {
    init() {
      this.patchCharacterVisuals();
    },

    setMask(entity, state) {
      if (!entity) return;
      entity.isMasked = Boolean(state);
      if (!entity._realName && entity.name && entity.name !== 'Гражданин') entity._realName = entity.name;
      if (!entity._realShortName && entity.shortName && entity.shortName !== 'Гражданин') entity._realShortName = entity.shortName;

      if (entity.isMasked) {
        entity.name = 'Гражданин';
        entity.shortName = 'Гражданин';
      } else {
        if (entity._realName) entity.name = entity._realName;
        if (entity._realShortName) entity.shortName = entity._realShortName;
      }
    },

    patchCharacterVisuals() {
      if (window.VLOutfits && typeof VLOutfits.resolvePlayerAppearance === 'function') {
        const origResolve = VLOutfits.resolvePlayerAppearance.bind(VLOutfits);
        VLOutfits.resolvePlayerAppearance = function (player) {
          const app = origResolve(player);
          if (player && player.isMasked) {
            return { ...app, head: { type: 'beanie', color: '#090d16', trimColor: '#1e293b' } };
          }
          return app;
        };
      }

      if (window.VLBus) {
        VLBus.on('world:updated', () => {
          const p = window.VLCore?.player;
          if (!p) return;
          if (!p._realName && p.name && p.name !== 'Гражданин') p._realName = p.name;
          if (!p._realShortName && p.shortName && p.shortName !== 'Гражданин') p._realShortName = p.shortName;

          if (p.isMasked) {
            p.name = 'Гражданин';
            p.shortName = 'Гражданин';
          } else {
            if (p.name === 'Гражданин' && p._realName) p.name = p._realName;
            if (p.shortName === 'Гражданин' && p._realShortName) p.shortName = p._realShortName;
          }
        });
      }
    },
  };
  const VLNpcVoiceController = {
    lastHandledPhrase: '',
    lastHandledTime: 0,

    findAddressedNpc(text) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs) || !VLCharacters.npcs.length) return null;
      const p = window.VLCore?.player || { x: 0, y: 0 };
      const norm = normalizeText(text);
      const words = norm.split(/[^а-яa-z0-9]+/).filter(Boolean);

      let namedMatch = null;
      let namedBestDist = 520;

      VLCharacters.npcs.forEach((npc) => {
        const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
        if (dist > namedBestDist || npc.isMasked) return;

        const aliases = buildEntityCallAliases(npc);
        const hit = words.some((w) => aliases.has(w)) || Array.from(aliases).some((al) => al.includes(' ') && norm.includes(al));
        if (hit) {
          namedMatch = npc;
          namedBestDist = dist;
        }
      });

      if (namedMatch) return namedMatch;

      if (window.VLRadial && VLRadial.selectedTarget) {
        const dSel = Math.hypot((VLRadial.selectedTarget.x || 0) - (p.x || 0), (VLRadial.selectedTarget.y || 0) - (p.y || 0));
        if (dSel <= 350) return VLRadial.selectedTarget;
      }

      let nearest = null;
      let minDist = 280;
      VLCharacters.npcs.forEach((npc) => {
        const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
        if (dist <= minDist) {
          minDist = dist;
          nearest = npc;
        }
      });
      return nearest;
    },

    computeRelativeDir(npc, player, mode) {
      const dx = (player.x || 0) - (npc.x || 0);
      const dy = (player.y || 0) - (npc.y || 0);
      let faceDir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
      if (mode === 'face') return faceDir;

      const opposite = { down: 'up', up: 'down', left: 'right', right: 'left' };
      const leftOf = { down: 'right', up: 'left', left: 'down', right: 'up' };
      const rightOf = { down: 'left', up: 'right', left: 'up', right: 'down' };

      if (mode === 'back') return opposite[faceDir];
      if (mode === 'left') return leftOf[faceDir];
      if (mode === 'right') return rightOf[faceDir];
      return faceDir;
    },

    npcSay(npc, text) {
      if (!window.VLChat) return;
      const speaker = npc.isMasked ? `Гражданин [${npc.id}]` : `${npc.name} [${npc.id}]`;
      VLChat.addMessage(`${speaker} говорит: ${text}`, '#F8FAFC');
    },

    processPhraseForNpc(rawText) {
      const norm = normalizeText(rawText);
      if (!norm) return;

      const now = Date.now();
      if (this.lastHandledPhrase === norm && now - this.lastHandledTime < 350) return;
      this.lastHandledPhrase = norm;
      this.lastHandledTime = now;

      const npc = this.findAddressedNpc(rawText);
      if (!npc) return;

      const p = window.VLCore?.player || { x: 0, y: 0 };

      if (/\b(ко мне|подойди|иди сюда)\b/.test(norm)) {
        npc.aiHold = false;
        npc.aiFollow = false;
        npc.aiComeToPlayer = true;
        this.npcSay(npc, 'Иду к вам!');
        return;
      }

      if (/\b(за мной|следуй за мной|иди за мной)\b/.test(norm)) {
        npc.aiHold = false;
        npc.aiComeToPlayer = false;
        npc.aiFollow = true;
        this.npcSay(npc, 'Хорошо, иду за вами.');
        return;
      }

      if (/\b(стой|остановись|постой|замри)\b/.test(norm)) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.aiComeToPlayer = false;
        npc.isMoving = false;
        npc.dir = this.computeRelativeDir(npc, p, 'face');
        this.npcSay(npc, 'Стою, слушаю вас.');
        return;
      }

      if (/\b(иди дальше|можешь идти|свободен|свободна|продолжай идти)\b/.test(norm)) {
        npc.aiHold = false;
        npc.aiFollow = false;
        npc.aiComeToPlayer = false;
        npc.aiTimer = 0.2;
        this.npcSay(npc, 'Хорошо, всего доброго!');
        return;
      }

      if (/\b(повернись|развернись)\b/.test(norm) || /\b(лицом|спиной|влево|вправо)\b/.test(norm)) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.isMoving = false;
        if (norm.includes('спин')) {
          npc.dir = this.computeRelativeDir(npc, p, 'back');
          this.npcSay(npc, 'Повернулся спиной.');
        } else if (norm.includes('влево') || norm.includes('налево')) {
          npc.dir = this.computeRelativeDir(npc, p, 'left');
          this.npcSay(npc, 'Повернулся влево.');
        } else if (norm.includes('вправо') || norm.includes('направо')) {
          npc.dir = this.computeRelativeDir(npc, p, 'right');
          this.npcSay(npc, 'Повернулся вправо.');
        } else {
          npc.dir = this.computeRelativeDir(npc, p, 'face');
          this.npcSay(npc, 'Повернулся лицом.');
        }
        return;
      }

      if (/\b(надень|одень)\s+маск/.test(norm)) {
        npc.aiHold = true;
        VLMaskSystem.setMask(npc, true);
        if (window.VLChat) VLChat.addMessage(`* Гражданин [${npc.id}] надел маску на лицо.`, '#E09EFF');
        return;
      }

      if (/\b(сними|убери)\s+маск/.test(norm)) {
        npc.aiHold = true;
        VLMaskSystem.setMask(npc, false);
        if (window.VLChat) VLChat.addMessage(`* ${npc._realName || npc.name} [${npc.id}] снял маску с лица.`, '#E09EFF');
        return;
      }

      if (/\b(покажи|предъяви|дай посмотреть)\b/.test(norm)) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.dir = this.computeRelativeDir(npc, p, 'face');

        if (norm.includes('паспорт')) {
          this.npcSay(npc, 'Вот мой паспорт, держите.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'passport');
          return;
        }
        if (norm.includes('мед') || norm.includes('справк')) {
          this.npcSay(npc, 'Вот моя медицинская карта.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'medcard');
          return;
        }
        if (norm.includes('лиценз') || norm.includes('права')) {
          this.npcSay(npc, 'Вот мои лицензии и водительское удостоверение.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'licenses');
          return;
        }
        if (norm.includes('трудов')) {
          this.npcSay(npc, 'Вот моя трудовая книжка.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'worklog');
          return;
        }
        if (norm.includes('удостоверен') || norm.includes('ксив')) {
          if (!npc.factionId) {
            this.npcSay(npc, 'У меня нет служебного удостоверения, я обычный гражданин.');
          } else {
            this.npcSay(npc, 'Вот моё служебное удостоверение.');
            if (window.VLDocuments) VLDocuments.openFor(npc, 'service_id');
          }
          return;
        }
      }

      const moneyMatch = norm.match(/\bдай\s+денег(?:\s+(\d+))?/);
      if (moneyMatch) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.dir = this.computeRelativeDir(npc, p, 'face');
        const reqSum = Math.max(10, Number(moneyMatch[1]) || 200);

        if ((npc.cash || 0) < reqSum || reqSum > 5000) {
          this.npcSay(npc, 'Извини, у меня с собой столько наличных нет.');
          return;
        }

        if (Math.random() < 0.22) {
          npc.cash -= reqSum;
          if (window.VLCore?.player) VLCore.player.cash = (VLCore.player.cash || 0) + reqSum;
          this.npcSay(npc, `Ладно, держи ${reqSum.toLocaleString('ru-RU')} ₽, выручу тебя.`);
          if (window.VLChat) VLChat.addMessage(`[Система] ${npc.isMasked ? 'Гражданин' : npc.name} передал вам ${reqSum.toLocaleString('ru-RU')} ₽.`, '#34D399');
        } else {
          const refusals = ['Извини, сам на мели до зарплаты.', 'Не могу, самому деньги нужны.', 'Нет лишних наличных, извини.'];
          this.npcSay(npc, refusals[Math.floor(Math.random() * refusals.length)]);
        }
      }
    },
  };

  function installAbsoluteChatInterceptor() {
    const input = document.getElementById('vl-chat-input');
    const sendBtn = document.getElementById('vl-chat-send');
    if (!input || !window.VLChat) {
      setTimeout(installAbsoluteChatInterceptor, 80);
      return;
    }

    const getSelectedChannel = () => {
      const activePill = document.querySelector('.vl-chat-tab.active, .vl-chat-pill.active, [data-channel].active');
      const pillText = (activePill?.dataset?.channel || activePill?.textContent || '').trim().toLowerCase();
      const chatProp = String(window.VLChat?.currentChannel || window.VLChat?.channel || window.VLChat?.activeTab || '').toLowerCase();
      return pillText || chatProp;
    };

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button, [data-channel], .vl-chat-tab, .vl-chat-pill');
      if (!btn) return;
      const label = (btn.dataset?.channel || btn.textContent || '').trim().toLowerCase();
      if (['рация', 'департамент', 'госволна', 'radio', 'dep', 'gov'].includes(label)) {
        const p = window.VLCore?.player;
        if (!p || !p.factionId) {
          e.preventDefault();
          e.stopImmediatePropagation();
          VLChat.addMessage('[Система] Не доступно', '#EF4444');
        }
      }
    }, true);

    const handleSubmission = (e) => {
      const raw = (input.value || '').trim();
      if (!raw) return;

      const p = window.VLCore?.player;
      const hasFaction = Boolean(p && p.factionId);
      const ch = getSelectedChannel();

      const isRadioCmd = /^\/(r|к)(\s|$)/i.test(raw);
      const isDepCmd = /^\/(d|в)(\s|$)/i.test(raw);
      const isGovCmd = /^\/gov(\s|$)/i.test(raw);

      const isRadioCh = !raw.startsWith('/') && (ch.includes('рац') || ch === 'radio' || ch === 'r');
      const isDepCh = !raw.startsWith('/') && (ch.includes('деп') || ch === 'dep' || ch === 'department' || ch === 'd');
      const isGovCh = !raw.startsWith('/') && (ch.includes('гос') || ch === 'gov' || ch === 'state');

      if (isRadioCmd || isDepCmd || isGovCmd || isRadioCh || isDepCh || isGovCh) {
        if (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
        input.value = '';
        if (typeof VLChat.closeInput === 'function') VLChat.closeInput();

        if (!hasFaction) {
          VLChat.addMessage('[Система] Не доступно', '#EF4444');
          return;
        }

        const org = p.factionName || 'Организация';
        const name = p._realShortName || p._realName || 'Денис Вишневский';
        const rankTitle = p.factionRankTitle || `Ранг ${p.factionRank || 1}`;
        const dept = p.factionDept || 'Основной отдел';

        if (isRadioCmd || isRadioCh) {
          const msg = isRadioCmd ? raw.replace(/^\/(r|к)\s*/i, '').trim() : raw;
          if (msg) VLChat.addMessage(`[R] [${org}] ${name}, ${rankTitle} (${dept}): ${msg}`, '#4ADE80');
        } else if (isDepCmd || isDepCh) {
          const msg = isDepCmd ? raw.replace(/^\/(d|в)\s*/i, '').trim() : raw;
          if (msg) VLChat.addMessage(`[D] [${org}] ${name}: ${msg}`, '#38BDF8');
        } else if (isGovCmd || isGovCh) {
          const msg = isGovCmd ? raw.replace(/^\/gov\s*/i, '').trim() : raw;
          if (msg) VLChat.addMessage(msg, '#1E3A8A');
        }
        return;
      }

      if (!raw.startsWith('/')) {
        const phraseCopy = raw;
        setTimeout(() => VLNpcVoiceController.processPhraseForNpc(phraseCopy), 160);
      }
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSubmission(e);
    }, true);

    if (sendBtn) {
      sendBtn.addEventListener('click', (e) => handleSubmission(e), true);
    }
  }
  const TRACKED_COMMANDS = [];

  function hookCommandsTracker() {
    if (!window.VLCommands || typeof VLCommands.register !== 'function' || VLCommands.register._tracked) return;
    const origRegister = VLCommands.register.bind(VLCommands);
    const wrapped = function (cmd, usage, desc, handler) {
      TRACKED_COMMANDS.push({ cmd, usage: usage || '', desc: desc || '' });
      return origRegister(cmd, usage, desc, handler);
    };
    wrapped._tracked = true;
    VLCommands.register = wrapped;
  }

  function registerAllCommands() {
    if (!window.VLCommands) {
      setTimeout(registerAllCommands, 80);
      return;
    }
    hookCommandsTracker();

    VLCommands.register('/ap', '', 'Показать полный список всех команд проекта', (args, chat) => {
      const combined = [...TRACKED_COMMANDS];
      const rawStore = VLCommands.commands || VLCommands.registry || VLCommands._commands || VLCommands.list;
      if (rawStore instanceof Map) {
        rawStore.forEach((v) => combined.push(v));
      } else if (Array.isArray(rawStore)) {
        combined.push(...rawStore);
      } else if (rawStore && typeof rawStore === 'object') {
        combined.push(...Object.values(rawStore));
      }

      const unique = [];
      const seen = new Set();
      combined.forEach((item) => {
        if (!item || !item.cmd) return;
        const key = item.cmd.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(item);
        }
      });

      chat.addMessage(`=== ВСЕ КОМАНДЫ ПРОЕКТА (${unique.length}) ===`, '#FACC15');
      unique.forEach((item) => {
        chat.addMessage(`• ${item.cmd}${item.usage ? ' ' + item.usage : ''} — ${item.desc || 'Команда сервера'}`, '#E2E8F0');
      });
    });

    VLCommands.register('/bot', '[муж|жен] [Имя Фамилия]', 'Создать живого NPC с одеждой, документами и предметами', (args, chat) => {
      let genderMode = 'random';
      const nameParts = [...args];
      if (nameParts.length > 0) {
        const f = nameParts[0].toLowerCase();
        if (f === 'муж' || f === 'м' || f === 'male') { genderMode = 'male'; nameParts.shift(); }
        else if (f === 'жен' || f === 'ж' || f === 'female') { genderMode = 'female'; nameParts.shift(); }
      }
      const npc = VLNpcManager.spawnBot({ genderMode, customName: nameParts.join(' ').trim() });
      if (!npc) return;
      chat.addMessage(`[NPC] Создан: ${npc.name} [ID ${npc.id}] | Пол: ${npc.gender} | Наличные: ${npc.cash.toLocaleString('ru-RU')} ₽`, '#34D399');
    });

    VLCommands.register('/botsp', '[ID]', 'Удалить всех ботов или конкретного бота по ID', (args, chat) => {
      if (!args.length) {
        const removed = VLNpcManager.removeBots(null);
        chat.addMessage(`[NPC] Удалено всех ботов с карты: ${removed}.`, '#F87171');
      } else {
        const removed = VLNpcManager.removeBots(Number(args[0]));
        chat.addMessage(removed > 0 ? `[NPC] Бот ID ${args[0]} удалён.` : `[NPC] Бот ID ${args[0]} не найден.`, removed > 0 ? '#F87171' : '#EF4444');
      }
    });

    VLCommands.register('/botfrac', '[ID] [фракция|0] [ранг]', 'Назначить бота во фракцию (0 — гражданин)', (args, chat) => {
      if (args.length < 2) return chat.addMessage('[Система] Использование: /botfrac [ID] [фракция|0] [ранг]', '#FBBF24');
      const res = VLNpcManager.setBotFaction(args[0], args[1], args[2] || 1);
      chat.addMessage(`[NPC] ${res.msg}`, res.ok ? '#38BDF8' : '#EF4444');
    });

    VLCommands.register('/setfrac', '[фракция|none] [ранг] [Должность] [Отдел]', 'Выдать себе фракцию и статус', (args, chat) => {
      const p = window.VLCore?.player;
      if (!p) return;
      const key = (args[0] || '').toLowerCase();
      if (!key || key === 'none' || key === '0') {
        p.factionId = null; p.factionName = null; p.factionRank = 0; p.factionRankTitle = null; p.factionDept = null;
        p.statusBadge = 'Гражданин'; p.statusBadgeColor = '#475569';
        if (window.VLOutfits) p.appearance = JSON.parse(JSON.stringify(VLOutfits.presets.start));
        return chat.addMessage('[Система] Вы вернули статус «Гражданин» и гражданскую одежду.', '#94A3B8');
      }

      const fc = FACTION_CATALOG[key];
      if (!fc) return chat.addMessage(`[Система] Доступные фракции: none, ${Object.keys(FACTION_CATALOG).join(', ')}`, '#FBBF24');

      const rank = Math.max(1, Math.min(10, Number(args[1]) || 1));
      const rankTitle = args[2] ? args[2].replace(/_/g, ' ') : (fc.ranks[rank] || `${rank} ранг`);
      const dept = args[3] ? args[3].replace(/_/g, ' ') : fc.defaultDept;

      p.factionId = fc.id; p.factionName = fc.name; p.factionRank = rank;
      p.factionRankTitle = rankTitle; p.factionDept = dept;
      p.statusBadge = fc.playerStatus; p.statusBadgeColor = fc.badgeColor;
      if (window.VLOutfits && VLOutfits.presets[fc.uniform]) {
        p.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[fc.uniform]));
      }
      chat.addMessage(`[Система] Статус обновлён: «${fc.playerStatus}» (${fc.name} | ${rankTitle} | Отдел: ${dept}).`, '#38BDF8');
    });

    VLCommands.register('/skin', '[ID] [одежда]', 'Сменить одежду боту или себе по ID (start, mvd, dps, medic и др.)', (args, chat) => {
      if (args.length < 2) {
        const available = window.VLOutfits ? Object.keys(VLOutfits.presets).join(', ') : 'start, mvd, dps, medic';
        return chat.addMessage(`[Система] Использование: /skin [ID] [одежда]. Доступно: ${available}`, '#FBBF24');
      }
      const targetId = Number(args[0]);
      const skinKey = args[1].toLowerCase();
      let target = (window.VLCore?.player && Number(VLCore.player.id) === targetId)
        ? VLCore.player
        : (window.VLCharacters?.npcs || []).find((n) => Number(n.id) === targetId);

      if (!target) return chat.addMessage(`[Система] Персонаж с ID ${args[0]} не найден.`, '#EF4444');
      if (!window.VLOutfits || !VLOutfits.presets[skinKey]) {
        return chat.addMessage(`[Система] Комплект «${skinKey}» не найден.`, '#EF4444');
      }
      target.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[skinKey]));
      chat.addMessage(`[Система] Одежда персонажа ${target._realName || target.name} [ID ${target.id}] изменена на «${skinKey}».`, '#34D399');
    });

    VLCommands.register('/mask', '', 'Надеть маску на лицо', (args, chat) => {
      if (!window.VLCore?.player) return;
      VLMaskSystem.setMask(VLCore.player, true);
      chat.addMessage('* Вы надели чёрную маску на лицо.', '#E09EFF');
    });

    VLCommands.register('/unmask', '', 'Снять маску с лица', (args, chat) => {
      if (!window.VLCore?.player) return;
      VLMaskSystem.setMask(VLCore.player, false);
      chat.addMessage('* Вы сняли маску с лица.', '#E09EFF');
    });
  }

  window.VL_FACTION_CATALOG = FACTION_CATALOG;
  window.VLWorldUpdate = VLWorldUpdate;
  window.VLNpcManager = VLNpcManager;
  window.VLMaskSystem = VLMaskSystem;
  window.VLNpcVoiceController = VLNpcVoiceController;

  function bootAll() {
    VLWorldUpdate.init();
    VLNpcManager.init();
    VLMaskSystem.init();
    installAbsoluteChatInterceptor();
    registerAllCommands();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAll);
  } else {
    bootAll();
  }
})();
