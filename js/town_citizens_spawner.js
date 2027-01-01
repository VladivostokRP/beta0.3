(function () {
  'use strict';

  // Полный пул из 100 персонажей (70 мужчин и 30 женщин)
  const CITIZENS_100_POOL = [
    // Мужчины (1–70)
    { name: 'Александр Белов', gender: 'Мужской' },
    { name: 'Алексей Громов', gender: 'Мужской' },
    { name: 'Андрей Ковалёв', gender: 'Мужской' },
    { name: 'Антон Соколов', gender: 'Мужской' },
    { name: 'Артём Волков', gender: 'Мужской' },
    { name: 'Артур Мельников', gender: 'Мужской' },
    { name: 'Богдан Тихонов', gender: 'Мужской' },
    { name: 'Борис Зайцев', gender: 'Мужской' },
    { name: 'Вадим Орлов', gender: 'Мужской' },
    { name: 'Валентин Морозов', gender: 'Мужской' },
    { name: 'Валерий Лебедев', gender: 'Мужской' },
    { name: 'Василий Семёнов', gender: 'Мужской' },
    { name: 'Виктор Егоров', gender: 'Мужской' },
    { name: 'Виталий Павлов', gender: 'Мужской' },
    { name: 'Владимир Козлов', gender: 'Мужской' },
    { name: 'Владислав Степанов', gender: 'Мужской' },
    { name: 'Вячеслав Николаев', gender: 'Мужской' },
    { name: 'Геннадий Фёдоров', gender: 'Мужской' },
    { name: 'Георгий Васильев', gender: 'Мужской' },
    { name: 'Герман Попов', gender: 'Мужской' },
    { name: 'Глеб Михайлов', gender: 'Мужской' },
    { name: 'Григорий Новиков', gender: 'Мужской' },
    { name: 'Даниил Петров', gender: 'Мужской' },
    { name: 'Денис Сидоров', gender: 'Мужской' },
    { name: 'Дмитрий Крылов', gender: 'Мужской' },
    { name: 'Евгений Максимов', gender: 'Мужской' },
    { name: 'Егор Осипов', gender: 'Мужской' },
    { name: 'Захар Белоусов', gender: 'Мужской' },
    { name: 'Иван Поляков', gender: 'Мужской' },
    { name: 'Игорь Соловьёв', gender: 'Мужской' },
    { name: 'Илья Виноградов', gender: 'Мужской' },
    { name: 'Кирилл Богданов', gender: 'Мужской' },
    { name: 'Константин Воробьёв', gender: 'Мужской' },
    { name: 'Лев Фролов', gender: 'Мужской' },
    { name: 'Леонид Жуков', gender: 'Мужской' },
    { name: 'Макар Баранов', gender: 'Мужской' },
    { name: 'Максим Комаров', gender: 'Мужской' },
    { name: 'Марат Киселёв', gender: 'Мужской' },
    { name: 'Марк Макаров', gender: 'Мужской' },
    { name: 'Матвей Андреев', gender: 'Мужской' },
    { name: 'Мирослав Кузнецов', gender: 'Мужской' },
    { name: 'Михаил Смирнов', gender: 'Мужской' },
    { name: 'Назар Пономарёв', gender: 'Мужской' },
    { name: 'Никита Ершов', gender: 'Мужской' },
    { name: 'Николай Голубев', gender: 'Мужской' },
    { name: 'Олег Кудрявцев', gender: 'Мужской' },
    { name: 'Павел Захаров', gender: 'Мужской' },
    { name: 'Пётр Романов', gender: 'Мужской' },
    { name: 'Платон Тимофеев', gender: 'Мужской' },
    { name: 'Роман Беляев', gender: 'Мужской' },
    { name: 'Ростислав Колесников', gender: 'Мужской' },
    { name: 'Руслан Гаврилов', gender: 'Мужской' },
    { name: 'Савелий Давыдов', gender: 'Мужской' },
    { name: 'Святослав Медведев', gender: 'Мужской' },
    { name: 'Семён Антонов', gender: 'Мужской' },
    { name: 'Сергей Тарасов', gender: 'Мужской' },
    { name: 'Станислав Журавлёв', gender: 'Мужской' },
    { name: 'Степан Никитин', gender: 'Мужской' },
    { name: 'Тарас Сорокин', gender: 'Мужской' },
    { name: 'Тимофей Миронов', gender: 'Мужской' },
    { name: 'Тимур Крыжов', gender: 'Мужской' },
    { name: 'Тихон Назаров', gender: 'Мужской' },
    { name: 'Фёдор Мартынов', gender: 'Мужской' },
    { name: 'Филипп Куликов', gender: 'Мужской' },
    { name: 'Эдуард Лазарев', gender: 'Мужской' },
    { name: 'Юрий Власов', gender: 'Мужской' },
    { name: 'Яков Карпов', gender: 'Мужской' },
    { name: 'Ярослав Гусев', gender: 'Мужской' },
    { name: 'Арсений Калинин', gender: 'Мужской' },
    { name: 'Давид Суворов', gender: 'Мужской' },

    // Женщины (71–100)
    { name: 'Алина Алексеева', gender: 'Женский' },
    { name: 'Алиса Герасимова', gender: 'Женский' },
    { name: 'Анастасия Денисова', gender: 'Женский' },
    { name: 'Ангелина Игнатьева', gender: 'Женский' },
    { name: 'Анна Капустина', gender: 'Женский' },
    { name: 'Арина Логинова', gender: 'Женский' },
    { name: 'Валерия Лукина', gender: 'Женский' },
    { name: 'Варвара Малинина', gender: 'Женский' },
    { name: 'Василиса Нестерова', gender: 'Женский' },
    { name: 'Вера Овчинникова', gender: 'Женский' },
    { name: 'Вероника Пахомова', gender: 'Женский' },
    { name: 'Виктория Рябова', gender: 'Женский' },
    { name: 'Галина Сафонова', gender: 'Женский' },
    { name: 'Дарья Селезнёва', gender: 'Женский' },
    { name: 'Диана Трофимова', gender: 'Женский' },
    { name: 'Ева Уварова', gender: 'Женский' },
    { name: 'Евгения Фадеева', gender: 'Женский' },
    { name: 'Екатерина Харитонова', gender: 'Женский' },
    { name: 'Елена Цветкова', gender: 'Женский' },
    { name: 'Елизавета Чернова', gender: 'Женский' },
    { name: 'Ирина Шаповалова', gender: 'Женский' },
    { name: 'Карина Шестакова', gender: 'Женский' },
    { name: 'Кира Щербакова', gender: 'Женский' },
    { name: 'Кристина Юдина', gender: 'Женский' },
    { name: 'Ксения Яковлева', gender: 'Женский' },
    { name: 'Марина Абрамова', gender: 'Женский' },
    { name: 'Мария Гордеева', gender: 'Женский' },
    { name: 'Наталья Елисеева', gender: 'Женский' },
    { name: 'Ольга Зимина', gender: 'Женский' },
    { name: 'Полина Кондратьева', gender: 'Женский' },
  ];

  // Расширенный словарь обращений для всех 100 имён
  const EXTRA_FIRST_ALIASES = {
    'антон': ['антоха', 'антошка'],
    'артур': ['артурчик', 'арт'],
    'богдан': ['бодя', 'богданчик'],
    'борис': ['боря', 'борька', 'борян'],
    'вадим': ['вадик', 'вадимка'],
    'валентин': ['валя', 'валентинчик'],
    'валерий': ['валера', 'валерка'],
    'василий': ['вася', 'васек', 'василич'],
    'виктор': ['витя', 'витька', 'витек'],
    'виталий': ['виталик', 'виталя'],
    'владимир': ['вова', 'вован', 'володя'],
    'вячеслав': ['слава', 'славик', 'славян'],
    'геннадий': ['гена', 'генка', 'генадий'],
    'георгий': ['жора', 'гоша', 'георг'],
    'герман': ['гера', 'германчик'],
    'григорий': ['гриша', 'гришка'],
    'даниил': ['даня', 'данил', 'данька', 'данила'],
    'денис': ['ден', 'дениска', 'денчик'],
    'евгений': ['женя', 'жека', 'женек'],
    'захар': ['захарка'],
    'иван': ['ваня', 'ванек', 'ванюша'],
    'игорь': ['игорек', 'игорян'],
    'лев': ['лева', 'левушка'],
    'леонид': ['леня', 'ленька'],
    'макар': ['макарка'],
    'марат': ['маратик'],
    'марк': ['марик'],
    'мирослав': ['мир', 'мирославчик'],
    'назар': ['назарка'],
    'николай': ['коля', 'колян', 'колясик'],
    'петр': ['петя', 'петруха'],
    'платон': ['платоша'],
    'ростислав': ['ростик', 'слава'],
    'савелий': ['сава', 'савелька'],
    'святослав': ['свят', 'слава'],
    'семен': ['сема', 'семенчик'],
    'степан': ['степа', 'степка'],
    'тарас': ['тарасик'],
    'тимофей': ['тима', 'тимоха'],
    'тихон': ['тиша', 'тихоня'],
    'федор': ['федя', 'федька'],
    'филипп': ['фил', 'филя'],
    'эдуард': ['эдик', 'эд'],
    'юрий': ['юра', 'юрик', 'юрец'],
    'яков': ['яша', 'яшка'],
    'арсений': ['сеня', 'арсюша'],
    'давид': ['давидка'],
    'алиса': ['алиска', 'алисочка'],
    'ангелина': ['геля', 'ангелинка', 'лина'],
    'варвара': ['варя', 'варенька', 'варварка'],
    'василиса': ['вася', 'василиска'],
    'вера': ['верочка', 'верка'],
    'галина': ['галя', 'галочка'],
    'ева': ['евочка'],
    'евгения': ['женя', 'женечка'],
    'елена': ['лена', 'леночка', 'ленка'],
    'ирина': ['ира', 'ирочка', 'иришка'],
    'карина': ['каринка', 'кариночка'],
    'кира': ['кирочка', 'кирка'],
    'марина': ['маринка', 'мариночка'],
  };

  const CITIZEN_ITEMS_POOL = [
    { id: 101, name: 'Смартфон', count: 1 },
    { id: 102, name: 'Бутылка воды', count: 1 },
    { id: 103, name: 'Энергетик «Приморье»', count: 1 },
    { id: 104, name: 'Пян-се горячий', count: 1 },
    { id: 105, name: 'Аптечка малая', count: 1 },
    { id: 106, name: 'Ремкомплект', count: 1 },
    { id: 107, name: 'Пачка сигарет', count: 1 },
    { id: 108, name: 'Ключи от квартиры', count: 1 },
    { id: 109, name: 'Шоколад «Приморский»', count: 1 },
    { id: 110, name: 'Кофе с собой', count: 1 },
  ];

  function createCitizenAppearance(isFemale, seed) {
    const femaleTops = ['#db2777', '#9333ea', '#0284c7', '#e11d48', '#0d9488', '#4f46e5', '#c026d3', '#ea580c', '#2563eb'];
    const maleTops = ['#1e293b', '#2563eb', '#0f766e', '#374151', '#7c2d12', '#1d4ed8', '#334155', '#065f46', '#4338ca'];
    const hatColors = ['#0f172a', '#1e293b', '#334155', '#475569', '#7f1d1d', '#1e3a8a', '#3f3f46'];
    const pantsColors = ['#0f172a', '#181c22', '#1e293b', '#27272a', '#1f2937'];
    const bootColors = ['#090d16', '#1e293b', '#78350f', '#374151', '#b45309'];

    const topCol = isFemale
      ? femaleTops[seed % femaleTops.length]
      : maleTops[seed % maleTops.length];
    const hatCol = hatColors[(seed * 3) % hatColors.length];
    const pantsCol = pantsColors[(seed * 5) % pantsColors.length];
    const bootCol = bootColors[(seed * 7) % bootColors.length];
    const hasHat = (seed % 5) !== 0;

    return {
      head: hasHat ? { type: 'beanie', color: hatCol, trimColor: '#090d16' } : { type: 'none' },
      top: { type: 'hoodie', color: topCol, accentColor: '#0f172a', sleeveColor: topCol },
      legs: { type: 'adidas_pants', color: pantsCol, stripeColor: (seed % 3 === 0) ? '#f8fafc' : null },
      feet: { type: 'winter_boots', color: bootCol, soleColor: '#05080f' },
    };
  }

  function createCitizenInventory(seed) {
    const count = 2 + (seed % 4);
    const items = [];
    for (let i = 0; i < count; i++) {
      const base = CITIZEN_ITEMS_POOL[(seed * 3 + i * 5) % CITIZEN_ITEMS_POOL.length];
      items.push({ ...base });
    }
    return items;
  }
  const VLCitizens100Integration = {
    init() {
      this.patchNpcManagerAndCommands();
      this.patchVoiceAliasRecognition();
    },

    pickFromPool100(genderMode) {
      const usedNames = new Set();
      if (window.VLCore?.player?.shortName) {
        usedNames.add(VLCore.player.shortName.toLowerCase());
      }
      if (window.VLCharacters && Array.isArray(VLCharacters.npcs)) {
        VLCharacters.npcs.forEach((n) => {
          const rn = (n._realName || n.name || '').toLowerCase();
          if (rn) usedNames.add(rn);
        });
      }

      let pool = CITIZENS_100_POOL;
      if (genderMode === 'male') {
        pool = CITIZENS_100_POOL.filter((c) => c.gender === 'Мужской');
      } else if (genderMode === 'female') {
        pool = CITIZENS_100_POOL.filter((c) => c.gender === 'Женский');
      }

      const available = pool.filter((c) => !usedNames.has(c.name.toLowerCase()));
      const source = available.length > 0 ? available : pool;
      return source[Math.floor(Math.random() * source.length)];
    },

    patchNpcManagerAndCommands() {
      const apply = () => {
        if (!window.VLNpcManager || typeof VLNpcManager.spawnBot !== 'function') {
          setTimeout(apply, 50);
          return;
        }
        if (VLNpcManager.spawnBot._pool100Patched) return;

        VLNpcManager.spawnBot = function ({ genderMode, customName } = {}) {
          if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return null;
          const p = window.VLCore?.player || { x: 0, y: 0, z: 0 };

          let fullName = '';
          let isFemale = false;

          if (customName && customName.trim()) {
            fullName = customName.trim();
            if (genderMode === 'female') isFemale = true;
            else if (genderMode === 'male') isFemale = false;
            else {
              const firstWord = fullName.split(/\s+/)[0].toLowerCase();
              isFemale = /(а|я)$/i.test(firstWord) && !['никита', 'илья', 'данила', 'савва', 'кузьма', 'фома', 'лука'].includes(firstWord);
            }
          } else {
            const entry = VLCitizens100Integration.pickFromPool100(genderMode);
            fullName = entry.name;
            isFemale = entry.gender === 'Женский';
          }

          const id = this.nextId++;
          const seed = id * 17 + Math.floor(Math.random() * 97);
          const angle = Math.random() * Math.PI * 2;
          const radius = 56 + Math.random() * 68;
          const spawnX = Math.round((p.x || 0) + Math.cos(angle) * radius);
          const spawnY = Math.round((p.y || 0) + Math.sin(angle) * radius);

          const civAppearance = createCitizenAppearance(isFemale, seed);
          const dirs = ['down', 'left', 'right', 'up'];

          const npc = {
            id,
            name: fullName,
            shortName: fullName,
            _realName: fullName,
            _realShortName: fullName,
            gender: isFemale ? 'Женский' : 'Мужской',
            age: 19 + (seed % 32),
            x: spawnX,
            y: spawnY,
            z: p.z || 0,
            dir: dirs[seed % dirs.length],
            health: 100,
            cash: 800 + Math.floor(Math.random() * 14000),
            bank: 4000 + Math.floor(Math.random() * 55000),
            inventory: createCitizenInventory(seed),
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
            aiState: 'walk',
            aiTimer: 2.0 + Math.random() * 3.0,
            aiTargetX: spawnX + (Math.random() < 0.5 ? -90 : 90),
            aiTargetY: spawnY + (Math.random() - 0.5) * 40,
            walkPhase: Math.random() * 6,
            isMoving: false,
            aiHold: false,
            aiFollow: false,
            aiComeToPlayer: false,
            isMasked: false,
          };

          if (window.VLDocuments && typeof VLDocuments.ensureEntityDocs === 'function') {
            VLDocuments.ensureEntityDocs(npc);
          }

          VLCharacters.npcs.push(npc);
          return npc;
        };

        VLNpcManager.spawnBot._pool100Patched = true;

        // Регистрируем алиас /bor и поддержку массового спавна (/bot 20 или /bor 20)
        const regCmds = () => {
          if (!window.VLCommands || typeof VLCommands.register !== 'function') {
            setTimeout(regCmds, 60);
            return;
          }

          const smartSpawnCmd = (args, chat) => {
            let genderMode = 'random';
            let count = 1;
            const tokens = [...args];

            if (tokens.length > 0) {
              const firstLow = tokens[0].toLowerCase();
              if (firstLow === 'муж' || firstLow === 'м' || firstLow === 'male') {
                genderMode = 'male';
                tokens.shift();
              } else if (firstLow === 'жен' || firstLow === 'ж' || firstLow === 'female') {
                genderMode = 'female';
                tokens.shift();
              }
            }

            if (tokens.length === 1 && /^\d+$/.test(tokens[0])) {
              count = Math.max(1, Math.min(30, Number(tokens[0])));
              tokens.shift();
            }

            const customName = tokens.join(' ').trim();
            if (count === 1) {
              const npc = VLNpcManager.spawnBot({ genderMode, customName });
              if (!npc) return;
              chat.addMessage(
                `[NPC] Создан: ${npc.name} [ID ${npc.id}] | Пол: ${npc.gender} | Наличные: ${npc.cash.toLocaleString('ru-RU')} ₽`,
                '#34D399'
              );
            } else {
              const created = [];
              for (let i = 0; i < count; i++) {
                const npc = VLNpcManager.spawnBot({ genderMode });
                if (npc) created.push(npc);
              }
              chat.addMessage(
                `[NPC] Создано ботов: ${created.length} шт. (ID ${created[0]?.id}–${created[created.length - 1]?.id}).`,
                '#34D399'
              );
            }
          };

          VLCommands.register('/bot', '[муж|жен] [кол-во | Имя Фамилия]', 'Создать живого NPC из базы 100 имён', smartSpawnCmd);
          VLCommands.register('/bots', '[муж|жен] [кол-во | Имя Фамилия]', 'Создать живого NPC (алиас /bot)', smartSpawnCmd);
          VLCommands.register('/bor', '[муж|жен] [кол-во | Имя Фамилия]', 'Создать живого NPC (алиас /bot)', smartSpawnCmd);
        };
        regCmds();
      };
      apply();
    },

    // Расширяем распознавание имён из списка 100 граждан в РП-чате
    patchVoiceAliasRecognition() {
      const hook = () => {
        if (!window.VLNpcVoiceReactions || typeof VLNpcVoiceReactions.handle !== 'function') {
          setTimeout(hook, 80);
          return;
        }
        if (VLNpcVoiceReactions.handle._aliases100Patched) return;

        const origHandle = VLNpcVoiceReactions.handle.bind(VLNpcVoiceReactions);
        VLNpcVoiceReactions.handle = function (rawPhrase) {
          let expanded = String(rawPhrase || '');
          const low = expanded.toLowerCase().replace(/ё/g, 'е');

          // Подставляем полное имя рядом с уменьшительным, чтобы бот точно откликнулся
          Object.entries(EXTRA_FIRST_ALIASES).forEach(([fullFirst, shortList]) => {
            shortList.forEach((sh) => {
              const rx = new RegExp('(^|\\s)' + sh + '(\\s|$|[!?.,])', 'i');
              if (rx.test(low) && !low.includes(fullFirst)) {
                expanded += ' ' + fullFirst;
              }
            });
          });

          return origHandle(expanded);
        };
        VLNpcVoiceReactions.handle._aliases100Patched = true;
      };
      hook();
    },
  };

  window.VLCitizens100Integration = VLCitizens100Integration;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLCitizens100Integration.init());
  } else {
    VLCitizens100Integration.init();
  }
})();
