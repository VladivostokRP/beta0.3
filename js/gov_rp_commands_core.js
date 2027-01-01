(function () {
  'use strict';

  function normStr(s) {
    return String(s || '').toLowerCase().replace(/ё/g, 'е').trim();
  }

  // Строит формы слова для званий/должностей (ед.ч., мн.ч., дательный/винительный падеж)
  function buildRankForms(title) {
    const low = normStr(title);
    const forms = new Set([low]);
    const words = low.split(/\s+/);
    const main = words[0] || '';
    if (main.length >= 4) {
      forms.add(main);
      const stem = main.replace(/(ий|ый|ой|ая|яя|ь|а|я|о|е|ы|и)$/i, '');
      if (stem.length >= 3) {
        forms.add(stem);
        forms.add(stem + 'ы');
        forms.add(stem + 'и');
        forms.add(stem + 'ам');
        forms.add(stem + 'ов');
        forms.add(stem + 'а');
        forms.add(stem + 'у');
      }
    }
    return Array.from(forms);
  }

  const VLGovCommandEngine = {
    lineupAnchor: { x: -3890, y: -265 }, // Коридор 2 этажа Правительства (запомнено для будущей отрисовки)
    lastHandledStamp: 0,
    lastHandledKey: '',

    init() {
      this.patchCharacterAnimations();
      this.hookChatAndRadio();
      this.startEscortAndDrillLoop();
    },

    getPlayer() {
      return window.VLCore?.player || window.VLCharacters?.player || null;
    },

    // Проверка верховной власти: Губернатор (gov 10) и Генерал-полковник ФСБ (fsb 10)
    isSupremeRuler(entity) {
      if (!entity) return false;
      const fid = String(entity.factionId || '').toLowerCase();
      const rank = Number(entity.factionRank) || 0;
      return (fid === 'gov' && rank >= 10) || (fid === 'fsb' && rank >= 10);
    },

    // Динамическая проверка прав персонажа/бота из настроек лидера VLFactionSystem
    hasRankPermission(entity, permKey, fallbackMinRank) {
      if (!entity || !entity.factionId) return false;
      if (this.isSupremeRuler(entity)) return true;

      const rank = Number(entity.factionRank) || 1;
      if (rank >= 10) return true;

      const fData = window.VLFactionSystem?.factions?.[entity.factionId];
      if (fData && fData.rankPermissions) {
        // Проверяем настройку для конкретного ранга (и наследуем от младших, если лидер включил доступ с N ранга)
        for (let r = rank; r >= 1; r--) {
          const perms = fData.rankPermissions[r];
          if (perms && typeof perms[permKey] === 'boolean') {
            return perms[permKey];
          }
        }
      }
      return rank >= (fallbackMinRank || 8);
    },

    getCommanderTitle(commander) {
      if (!commander) return 'начальник';
      if (commander.factionRankTitle) return commander.factionRankTitle;
      const fData = window.VLFactionSystem?.factions?.[commander.factionId];
      if (fData?.ranks?.[commander.factionRank]) return fData.ranks[commander.factionRank];
      return commander.statusBadge || 'начальник';
    },

    botReply(bot, text, viaRadio) {
      if (!window.VLChat) return;
      const rTitle = bot.factionRankTitle || (bot.factionRank + ' ранг');
      const bName = bot._realName || bot.name;
      if (viaRadio) {
        VLChat.addMessage('[R] ' + rTitle + ' ' + bName + ' [' + bot.id + ']: ' + text, '#38BDF8');
      } else {
        VLChat.addMessage(rTitle + ' ' + bName + ' [' + bot.id + '] говорит: ' + text, '#F8FAFC');
      }
    },

    botMe(bot, actionText) {
      if (!window.VLChat) return;
      const bName = bot._realName || bot.name;
      VLChat.addMessage('* ' + bName + ' [' + bot.id + '] ' + actionText, '#E09EFF');
    },

    // Поиск целевого бота по имени/фамилии/ID в реплике
    findBotByNameInText(rawText, filterList) {
      const list = filterList || (window.VLCharacters?.npcs || []);
      const low = normStr(rawText);
      const words = low.split(/[^а-яa-z0-9]+/).filter(Boolean);

      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        if (!b) continue;
        if (words.includes(String(b.id))) return b;

        const full = normStr(b._realName || b.name);
        if (full && low.includes(full)) return b;

        const parts = full.split(/\s+/);
        const fn = parts[0] || '';
        const ln = parts[1] || '';

        if (ln && ln.length >= 4) {
          const lnStem = ln.replace(/(ова|ева|ина|ая|ов|ев|ин|ий|ый|ой)$/i, '');
          if (lnStem.length >= 3 && words.some((w) => w.startsWith(lnStem))) return b;
        }
        if (fn && fn.length >= 4) {
          const fnStem = fn.slice(0, -1);
          if (words.some((w) => w.startsWith(fnStem))) return b;
        }
      }
      return null;
    },

    // Универсальный резолвер адресации приказа:
    // Лично / Конкретный ранг (из меню лидера) / Младший состав (1-6) / Старший состав (7+) / Отдел (из меню лидера) / Все
    resolveAddressedBots(rawText, commander, viaRadio) {
      const npcs = Array.isArray(window.VLCharacters?.npcs) ? VLCharacters.npcs : [];
      const p = this.getPlayer() || { x: 0, y: 0 };
      const low = normStr(rawText);
      const supreme = this.isSupremeRuler(commander);

      // Фильтр по фракции и дистанции (в рации — вся карта, в РП-чате — радиус 650px)
      const candidates = npcs.filter((b) => {
        if (!b || !b.factionId) return false;
        if (!supreme && b.factionId !== commander.factionId) return false;
        if (!viaRadio && Math.hypot((b.x || 0) - (p.x || 0), (b.y || 0) - (p.y || 0)) > 650) return false;
        return true;
      });

      if (!candidates.length) return [];

      // 1. Проверяем обращение по отделу (динамически из настроек лидера VLFactionSystem!)
      const matchedDepts = new Set();
      candidates.forEach((b) => {
        const fData = window.VLFactionSystem?.factions?.[b.factionId];
        const depts = Array.isArray(fData?.departments) ? fData.departments : [];
        depts.forEach((dName) => {
          const dLow = normStr(dName);
          if (dLow && low.includes(dLow)) matchedDepts.add(dLow);
        });
        if (b.factionDept && low.includes(normStr(b.factionDept))) {
          matchedDepts.add(normStr(b.factionDept));
        }
      });

      if (matchedDepts.size > 0) {
        return candidates.filter((b) => matchedDepts.has(normStr(b.factionDept)));
      }

      // 2. Проверяем обращение по составам ("старший состав" 7+, "младший состав" 1-6)
      if (/старш\w*\s+состав/.test(low)) {
        return candidates.filter((b) => (Number(b.factionRank) || 1) >= 7);
      }
      if (/младш\w*\s+состав/.test(low)) {
        return candidates.filter((b) => (Number(b.factionRank) || 1) <= 6);
      }

      // 3. Проверяем обращение по конкретному званию/рангу (динамически из настроек лидера!)
      const matchedRanks = new Set();
      candidates.forEach((b) => {
        const fData = window.VLFactionSystem?.factions?.[b.factionId];
        const rankTitle = b.factionRankTitle || fData?.ranks?.[b.factionRank] || '';
        const forms = buildRankForms(rankTitle);
        if (forms.some((f) => new RegExp('(^|\\s)' + f + '(\\s|$|[!?.,])', 'i').test(low))) {
          matchedRanks.add(Number(b.factionRank));
        }
      });

      if (matchedRanks.size > 0) {
        return candidates.filter((b) => matchedRanks.has(Number(b.factionRank)));
      }

      // 4. Проверяем общее обращение ко всем ("все", "состав", "сотрудники", "строй", "здравия желаю", "смирно", "вольно")
      if (/(^|\s)(все|всем|состав|сотрудник\w*|строй|здравия желаю|смирно|вольно|закончить тренировку|принять упор)(\s|$|[!?.,])/.test(low)) {
        return candidates;
      }

      // 5. Личное обращение по имени, фамилии или ID (если в приказе 2 имени — берём первого как исполнителя)
      const personalBot = this.findBotByNameInText(rawText, candidates);
      if (personalBot) return [personalBot];

      // 6. Если в строю уже стоят боты и команда адресована строю без имени
      const inLineup = candidates.filter((b) => b.inGovLineup);
      if (inLineup.length > 0 && /(упор|честь|смирно|вольно|здравия|тренировк|окончен)/.test(low)) {
        return inLineup;
      }

      // 7. Если рядом стоит один ближайший сотрудник (в пределах 240px в РП-чате)
      if (!viaRadio) {
        let nearest = null;
        let bestD = 240;
        candidates.forEach((b) => {
          const d = Math.hypot((b.x || 0) - (p.x || 0), (b.y || 0) - (p.y || 0));
          if (d < bestD) {
            bestD = d;
            nearest = b;
          }
        });
        if (nearest) return [nearest];
      }

      return [];
    },

    // Проверка субординации + выдача выговора при приказе старшему по рангу
    checkSubordination(commander, bot, viaRadio) {
      if (this.isSupremeRuler(commander)) return true;

      const cmdRank = Number(commander.factionRank) || 1;
      const botRank = Number(bot.factionRank) || 1;

      if (cmdRank > botRank) return true;

      // Если приказывает младший по рангу старшему
      if (cmdRank < botRank) {
        const canWarn = this.hasRankPermission(bot, 'warn_give', 8);
        if (canWarn) {
          commander.factionWarns = (Number(commander.factionWarns) || 0) + 1;
          this.botReply(
            bot,
            'Отставить! Вы младше меня по званию (' + cmdRank + ' ранг против ' + botRank + '). Выдаю вам выговор за нарушение субординации! (Выговоров: ' + commander.factionWarns + '/3)',
            viaRadio
          );
          if (window.VLChat) {
            VLChat.addMessage('[Фракция] ' + (bot._realName || bot.name) + ' выдал вам выговор за нарушение субординации.', '#EF4444');
          }
        } else {
          this.botReply(bot, 'Отставить! Вы не имеете права отдавать мне приказы — я старше вас по рангу.', viaRadio);
        }
        return false;
      }

      // Равные ранги
      this.botReply(bot, 'Мы с вами в одном звании, приказывать мне вы не можете.', viaRadio);
      return false;
    },
    // =========================================================================
    // ЖИВЫЕ АНИМАЦИИ СТРОЕВОЙ ПОДГОТОВКИ (ОТЖИМАНИЯ, ПРИСЕДАНИЯ, ОТДАЧА ЧЕСТИ)
    // =========================================================================
    patchCharacterAnimations() {
      const patch = () => {
        if (!window.VLCharacterRenderer || typeof VLCharacterRenderer.drawEntity !== 'function') {
          setTimeout(patch, 50);
          return;
        }
        if (VLCharacterRenderer.drawEntity._govDrillPatched) return;

        const origDraw = VLCharacterRenderer.drawEntity.bind(VLCharacterRenderer);
        VLCharacterRenderer.drawEntity = function (ctx, entity, sx, sy) {
          if (!entity || !entity.drillAnim) {
            return origDraw(ctx, entity, sx, sy);
          }

          const t = performance.now() * 0.0055;
          const anim = entity.drillAnim;

          if (anim === 'pushups') {
            // Анимация отжиманий в упоре лёжа в реальном времени
            const bob = Math.abs(Math.sin(t)) * 5;
            ctx.save();
            ctx.translate(sx, sy - 6 + bob);
            ctx.rotate(entity.dir === 'left' ? -1.42 : 1.42);
            origDraw(ctx, entity, 0, 16);
            ctx.restore();
            return;
          }

          if (anim === 'squats') {
            // Анимация приседаний в упоре сидя
            const squatOffset = Math.abs(Math.sin(t)) * 10;
            origDraw(ctx, entity, sx, sy + squatOffset);
            return;
          }

          // Воинское приветствие (рука к правому виску)
          origDraw(ctx, entity, sx, sy);
          if (anim === 'salute') {
            ctx.save();
            ctx.strokeStyle = '#f1c29b';
            ctx.lineWidth = 3.2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(sx + 6, sy - 30);
            ctx.lineTo(sx + 10, sy - 38);
            ctx.lineTo(sx + 5, sy - 43);
            ctx.stroke();
            ctx.restore();
          }
        };
        VLCharacterRenderer.drawEntity._govDrillPatched = true;
      };
      patch();
    },

    // Цикл движения ботов в строй, шага вперёд и конвоирования ("Веди за собой")
    startEscortAndDrillLoop() {
      let lastT = performance.now();
      const stepLoop = (now) => {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;

        const npcs = Array.isArray(window.VLCharacters?.npcs) ? VLCharacters.npcs : [];
        const p = this.getPlayer();

        npcs.forEach((npc) => {
          if (!npc) return;

          // 1. Конвоирование задержанного ("Веди за собой")
          if (npc.escortedBy) {
            const escort = npc.escortedBy;
            const dx = (escort.x || 0) - (npc.x || 0);
            const dy = (escort.y || 0) - (npc.y || 0);
            const dist = Math.hypot(dx, dy);
            if (dist > 36) {
              npc.x += (dx / dist) * 86 * dt;
              npc.y += (dy / dist) * 86 * dt;
              npc.isMoving = true;
              npc.walkPhase = (npc.walkPhase || 0) + dt * 8;
              npc.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
            } else {
              npc.isMoving = false;
            }
          }

          // 2. Плавный выход на позицию в строю или шаг вперёд
          if (npc.lineupGoal) {
            const dx = npc.lineupGoal.x - (npc.x || 0);
            const dy = npc.lineupGoal.y - (npc.y || 0);
            const dist = Math.hypot(dx, dy);
            if (dist > 3) {
              npc.x += (dx / dist) * 82 * dt;
              npc.y += (dy / dist) * 82 * dt;
              npc.isMoving = true;
              npc.walkPhase = (npc.walkPhase || 0) + dt * 8;
              npc.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
            } else {
              npc.x = npc.lineupGoal.x;
              npc.y = npc.lineupGoal.y;
              npc.isMoving = false;
              npc.dir = npc.lineupGoal.faceDir || 'down';
              npc.lineupGoal = null;
            }
          }
        });

        requestAnimationFrame(stepLoop);
      };
      requestAnimationFrame(stepLoop);
    },

    // Поиск второй цели (гражданина или сотрудника) для кадровых/силовых команд
    findTargetPersonExcludingExecutor(rawText, executorBot) {
      const p = this.getPlayer();
      const npcs = Array.isArray(window.VLCharacters?.npcs) ? VLCharacters.npcs : [];
      const low = normStr(rawText);

      if (/(^|\s)(мне|меня|мной)(\s|$|[!?.,])/.test(low) && p) {
        return p;
      }

      const pool = npcs.filter((n) => n && n !== executorBot);
      const foundNpc = this.findBotByNameInText(rawText, pool);
      if (foundNpc) return foundNpc;

      // Если не указано имя, но рядом есть гражданский/задержанный — берём ближайшего
      let nearest = null;
      let minDist = 180;
      pool.forEach((n) => {
        const d = Math.hypot((n.x || 0) - (executorBot.x || 0), (n.y || 0) - (executorBot.y || 0));
        if (d < minDist) {
          minDist = d;
          nearest = n;
        }
      });
      return nearest;
    },

    // Главный обработчик всех команд Правительства (Строевые, Фракционные, Обычные действия)
    processCommand(rawText, viaRadio) {
      const commander = this.getPlayer();
      if (!commander || !commander.factionId) return false;

      // Разрешаем команды, если игрок в Правительстве ИЛИ является Верховным правителем (Губернатор / Ген-полк ФСБ)
      if (commander.factionId !== 'gov' && !this.isSupremeRuler(commander)) return false;

      const low = normStr(rawText);
      const bots = this.resolveAddressedBots(rawText, commander, viaRadio);
      if (!bots.length) return false;

      // Проверяем, подходит ли текст под одну из команд ядра
      const isDrillOrFactionCmd =
        /(в\s+строй|^строй\b|упор\s+лежа|упор\s+сидя|закончить\s+тренировк|отдать\s+честь|здравия\s+желаю|смирно|вольно|покинуть\s+строй|строй\s+окончен|шаг\s+вперед|покажи\s+(удостоверен|ксив|паспорт|мед|лиценз|права|трудов)|уволь\b|прими\b|смени\s+(форму|тэг|тег|отдел|погоны)|повысь\b|понизь\b|выдай\s+выговор|сними\s+выговор|в\s+розыск|сними\s+розыск|надень\s+наручники|сними\s+наручники|веди\s+за\s+собой|останови\s+конвой|выдай\s+лиценз|забери\s+лиценз|изыми\s+лиценз)/.test(low);

      if (!isDrillOrFactionCmd) return false;

      const validBots = bots.filter((b) => this.checkSubordination(commander, b, viaRadio));
      if (!validBots.length) return true;

      const cmdTitle = this.getCommanderTitle(commander);

      // -----------------------------------------------------------------------
      // 1. СТРОЕВЫЕ КОМАНДЫ
      // -----------------------------------------------------------------------
      if (/(^|\s)(в\s+строй|строй)(\s|$|[!?.,])/.test(low) && !low.includes('покинуть') && !low.includes('окончен')) {
        // Строятся вдоль коридора 2 этажа Правительства (или перед командующим, если он на улице)
        const baseX = commander.y < -310 ? this.lineupAnchor.x : (commander.x - ((validBots.length - 1) * 18));
        const baseY = commander.y < -310 ? this.lineupAnchor.y : (commander.y - 54);

        validBots.forEach((b, idx) => {
          b.aiHold = true;
          b.aiFollow = false;
          b.inGovLineup = true;
          b.drillAnim = null;
          b.lineupGoal = { x: baseX + idx * 36, y: baseY, faceDir: 'down' };
        });
        this.botReply(validBots[0], 'Есть, товарищ ' + cmdTitle + '! Становимся в строй!', viaRadio);
        return true;
      }

      if (low.includes('упор лежа')) {
        validBots.forEach((b) => {
          b.aiHold = true;
          b.drillAnim = 'pushups';
        });
        this.botMe(validBots[0], 'и строй приняли упор лёжа и приступили к отжиманиям.');
        return true;
      }

      if (low.includes('упор сидя')) {
        validBots.forEach((b) => {
          b.aiHold = true;
          b.drillAnim = 'squats';
        });
        this.botMe(validBots[0], 'и строй приняли упор сидя и приступили к приседаниям.');
        return true;
      }

      if (low.includes('закончить тренировк')) {
        validBots.forEach((b) => {
          b.drillAnim = null;
        });
        this.botReply(validBots[0], 'Есть! Тренировка окончена!', viaRadio);
        return true;
      }

      if (low.includes('отдать честь')) {
        validBots.forEach((b) => {
          b.aiHold = true;
          b.drillAnim = 'salute';
          this.botMe(b, 'приложил правую руку к правому виску, отдавая воинское приветствие.');
        });
        return true;
      }

      if (low.includes('здравия желаю')) {
        validBots.forEach((b) => {
          this.botReply(b, 'Здравия желаю, товарищ ' + cmdTitle + '!', viaRadio);
        });
        return true;
      }

      if (/(^|\s)смирно(\s|$|[!?.,])/.test(low)) {
        validBots.forEach((b) => {
          b.aiHold = true;
          b.drillAnim = null;
          this.botMe(b, 'встал в стойку смирно.');
        });
        return true;
      }

      if (/(^|\s)вольно(\s|$|[!?.,])/.test(low)) {
        validBots.forEach((b) => {
          b.drillAnim = null;
          this.botMe(b, 'принял положение вольно.');
        });
        return true;
      }

      if (low.includes('шаг вперед')) {
        validBots.forEach((b) => {
          b.aiHold = true;
          b.lineupGoal = { x: b.x, y: b.y + 28, faceDir: 'down' };
          this.botMe(b, 'сделал строевой шаг вперёд из строя.');
        });
        return true;
      }

      if (low.includes('покинуть строй')) {
        validBots.forEach((b) => {
          b.inGovLineup = false;
          b.drillAnim = null;
          b.aiHold = false;
          b.aiTimer = 0.2;
          this.botReply(b, 'Есть, покидаю строй!', viaRadio);
        });
        return true;
      }

      if (low.includes('строй окончен')) {
        validBots.forEach((b) => {
          b.inGovLineup = false;
          b.drillAnim = null;
          b.aiHold = false;
          b.aiTimer = 0.2;
        });
        this.botReply(validBots[0], 'Есть, товарищ ' + cmdTitle + '! Строй окончен, расходимся!', viaRadio);
        return true;
      }

      // -----------------------------------------------------------------------
      // 2. ФРАКЦИОННЫЕ И КАДРОВЫЕ КОМАНДЫ
      // -----------------------------------------------------------------------
      const execBot = validBots[0];

      if (/(покажи|предъяви)\s+(удостоверен|ксив|паспорт|мед|лиценз|права|трудов)/.test(low)) {
        const recipient = this.findTargetPersonExcludingExecutor(rawText, execBot) || commander;
        const toPlayer = recipient === commander;
        execBot.aiHold = true;
        execBot.drillAnim = 'salute';
        setTimeout(() => { execBot.drillAnim = null; }, 2200);

        if (low.includes('удостоверен') || low.includes('ксив')) {
          this.botMe(execBot, 'достал служебное удостоверение и предъявил его ' + (toPlayer ? (commander.name || 'вам') : (recipient._realName || recipient.name)) + '.');
          if (toPlayer && window.VLDocuments) VLDocuments.openFor(execBot, 'service_id');
          return true;
        }
        if (low.includes('паспорт')) {
          this.botMe(execBot, 'достал паспорт гражданина РФ и предъявил его.');
          if (toPlayer && window.VLDocuments) VLDocuments.openFor(execBot, 'passport');
          return true;
        }
        if (low.includes('мед')) {
          this.botMe(execBot, 'достал медицинскую карту и предъявил её.');
          if (toPlayer && window.VLDocuments) VLDocuments.openFor(execBot, 'medcard');
          return true;
        }
        if (low.includes('лиценз') || low.includes('права')) {
          this.botMe(execBot, 'достал пакет лицензий и предъявил его.');
          if (toPlayer && window.VLDocuments) VLDocuments.openFor(execBot, 'licenses');
          return true;
        }
        if (low.includes('трудов')) {
          this.botMe(execBot, 'достал трудовую книжку и предъявил её.');
          if (toPlayer && window.VLDocuments) VLDocuments.openFor(execBot, 'worklog');
          return true;
        }
      }

      // Увольнение сотрудника госфракции или своей фракции
      if (/(^|\s)уволь\b/.test(low)) {
        if (!this.hasRankPermission(execBot, 'dismiss', 9)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot);
        if (!target || !target.factionId) {
          this.botReply(execBot, 'Не вижу указанного сотрудника для увольнения.', viaRadio);
          return true;
        }
        const prevFrac = target.factionName || target.factionId;
        if (window.VLFactionSystem?.dismissMember) {
          VLFactionSystem.dismissMember(target, 'Уволен по приказу ' + cmdTitle);
        } else {
          target.factionId = null;
          target.factionName = null;
          target.factionRank = 0;
          target.badge = 'Гражданин';
        }
        this.botReply(execBot, 'Есть! Сотрудник ' + (target._realName || target.name) + ' уволен из «' + prevFrac + '».', viaRadio);
        return true;
      }

      // Принятие во фракцию
      if (/(^|\s)прими\b/.test(low)) {
        if (!this.hasRankPermission(execBot, 'invite', 8)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Не вижу гражданина для принятия во фракцию.', viaRadio);
          return true;
        }
        if (window.VLNpcManager?.setBotFaction && target !== commander) {
          VLNpcManager.setBotFaction(target.id, execBot.factionId, 1);
        }
        this.botReply(execBot, 'Есть! Гражданин ' + (target._realName || target.name) + ' принят на 1 ранг.', viaRadio);
        return true;
      }

      // Повышение / Понижение
      if (/(^|\s)(повысь|понизь)\b/.test(low)) {
        const isUp = low.includes('повысь');
        if (!this.hasRankPermission(execBot, isUp ? 'promote' : 'demote', 8)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot);
        if (!target || !target.factionId) {
          this.botReply(execBot, 'Не вижу сотрудника для изменения ранга.', viaRadio);
          return true;
        }
        const newRank = Math.max(1, Math.min(9, (Number(target.factionRank) || 1) + (isUp ? 1 : -1)));
        if (window.VLNpcManager?.setBotFaction && target !== commander) {
          VLNpcManager.setBotFaction(target.id, target.factionId, newRank);
        } else {
          target.factionRank = newRank;
        }
        this.botReply(execBot, 'Есть! Сотруднику ' + (target._realName || target.name) + ' установлен ' + newRank + ' ранг.', viaRadio);
        return true;
      }

      // Выдача / Снятие выговора
      if (/(выдай|сними)\s+выговор/.test(low)) {
        const isGive = low.includes('выдай');
        if (!this.hasRankPermission(execBot, isGive ? 'warn_give' : 'warn_remove', 8)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot);
        if (!target || !target.factionId) {
          this.botReply(execBot, 'Не вижу сотрудника.', viaRadio);
          return true;
        }
        target.factionWarns = Math.max(0, (Number(target.factionWarns) || 0) + (isGive ? 1 : -1));
        this.botReply(execBot, 'Есть! ' + (isGive ? 'Выдан выговор' : 'Снят выговор') + ' сотруднику ' + (target._realName || target.name) + ' (' + target.factionWarns + '/3).', viaRadio);
        return true;
      }

      // Смена формы / отдела / тэга / погон
      if (/смени\s+(форму|тэг|тег|отдел|погоны)/.test(low)) {
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot) || execBot;
        if (low.includes('форму')) {
          if (!this.hasRankPermission(execBot, 'change_uniform', 8)) {
            this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
            return true;
          }
          const skinMatch = low.match(/форму\s+([a-z0-9_]+)/i);
          const skinKey = skinMatch ? skinMatch[1] : 'start';
          if (window.VLOutfits?.presets?.[skinKey]) {
            target.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[skinKey]));
          }
          this.botReply(execBot, 'Есть! Форма обновлена.', viaRadio);
          return true;
        }
        if (low.includes('отдел')) {
          if (!this.hasRankPermission(execBot, 'change_dept', 8)) {
            this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
            return true;
          }
          const fData = window.VLFactionSystem?.factions?.[target.factionId];
          const foundDept = (fData?.departments || []).find((d) => low.includes(normStr(d)));
          if (foundDept) target.factionDept = foundDept;
          this.botReply(execBot, 'Есть! Отдел изменён' + (foundDept ? ' на «' + foundDept + '»' : '') + '.', viaRadio);
          return true;
        }
        if (low.includes('тэг') || low.includes('тег')) {
          const tagPart = rawText.split(/тэг|тег/i)[1]?.trim() || 'Сотрудник';
          target.factionTag = tagPart;
          this.botReply(execBot, 'Есть! Установлен тэг [' + tagPart + '].', viaRadio);
          return true;
        }
        if (low.includes('погоны')) {
          if (!this.hasRankPermission(execBot, 'change_epaulettes', 9)) {
            this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
            return true;
          }
          this.botReply(execBot, 'Есть! Погоны заменены.', viaRadio);
          return true;
        }
      }

      // -----------------------------------------------------------------------
      // 3. ОБЫЧНЫЕ СИЛОВЫЕ И ЛИЦЕНЗИОННЫЕ ДЕЙСТВИЯ
      // -----------------------------------------------------------------------
      if (low.includes('в розыск') || low.includes('сними розыск')) {
        const isAdd = low.includes('в розыск');
        if (!this.hasRankPermission(execBot, 'wanted', 4)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Укажите гражданина.', viaRadio);
          return true;
        }
        const lvlMatch = rawText.match(/\b([1-6])\b/);
        const lvl = isAdd ? (lvlMatch ? Number(lvlMatch[1]) : 3) : 0;
        target.wantedLevel = lvl;
        this.botReply(execBot, isAdd ? ('Есть! Гражданин ' + (target._realName || target.name) + ' объявлен в розыск (' + lvl + ' ур.).') : ('Есть! Розыск с гражданина ' + (target._realName || target.name) + ' снят.'), viaRadio);
        return true;
      }

      if (low.includes('надень наручники') || low.includes('сними наручники')) {
        const isCuff = low.includes('надень наручники');
        if (!this.hasRankPermission(execBot, 'cuff', 2)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Не вижу гражданина рядом.', viaRadio);
          return true;
        }
        target.isHandcuffed = isCuff;
        target.aiHold = isCuff;
        this.botMe(execBot, (isCuff ? 'щёлкнул наручниками на запястьях ' : 'снял наручники с ') + (target._realName || target.name) + '.');
        return true;
      }

      if (low.includes('веди за собой')) {
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Не вижу кого конвоировать.', viaRadio);
          return true;
        }
        target.escortedBy = execBot;
        execBot.aiFollow = true;
        this.botMe(execBot, 'взял ' + (target._realName || target.name) + ' под руку и повёл за собой.');
        return true;
      }

      if (low.includes('останови конвой')) {
        const npcs = window.VLCharacters?.npcs || [];
        npcs.forEach((n) => {
          if (n.escortedBy === execBot) {
            n.escortedBy = null;
            n.aiHold = true;
          }
        });
        execBot.aiFollow = false;
        this.botReply(execBot, 'Есть, конвоирование остановлено.', viaRadio);
        return true;
      }

      if (/(выдай|забери|изыми)\s+лиценз/.test(low)) {
        const isGive = low.includes('выдай');
        if (!this.hasRankPermission(execBot, 'licenses', 5)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonExcludingExecutor(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Укажите гражданина.', viaRadio);
          return true;
        }
        if (window.VLDocuments?.ensureEntityDocs) {
          const docs = VLDocuments.ensureEntityDocs(target);
          if (docs?.licenses) {
            if (low.includes('оружи')) docs.licenses.weapon = isGive;
            else if (low.includes('рыб')) docs.licenses.fishing = isGive;
            else docs.licenses.catB = isGive;
          }
        }
        this.botReply(execBot, 'Есть! Лицензия для ' + (target._realName || target.name) + (isGive ? ' оформлена.' : ' аннулирована.'), viaRadio);
        return true;
      }

      return false;
    },

    hookChatAndRadio() {
      const bind = () => {
        if (!window.VLChat || typeof VLChat.addMessage !== 'function') {
          setTimeout(bind, 80);
          return;
        }
        if (VLChat.addMessage._govCmdCoreHooked) return;

        const origAdd = VLChat.addMessage.bind(VLChat);
        VLChat.addMessage = function (text, color) {
          origAdd(text, color);

          const raw = String(text || '');
          // Игнорируем реплики самих ботов [ID 100+] и системные сообщения
          if (raw.startsWith('*') || raw.startsWith('[Система]') || raw.startsWith('[NPC]')) return;
          if (/\[1\d\d+\]/.test(raw)) return;

          const isRadioMsg = raw.startsWith('[R]') || raw.startsWith('[Рация]');
          let phrase = raw;
          const sayIdx = raw.indexOf('говорит:');
          const colonIdx = raw.indexOf(':');
          if (sayIdx !== -1) phrase = raw.slice(sayIdx + 8).trim();
          else if (isRadioMsg && colonIdx !== -1) phrase = raw.slice(colonIdx + 1).trim();

          if (!phrase) return;

          const now = Date.now();
          const key = (isRadioMsg ? 'R:' : 'RP:') + normStr(phrase);
          if (VLGovCommandEngine.lastHandledKey === key && now - VLGovCommandEngine.lastHandledStamp < 400) return;
          VLGovCommandEngine.lastHandledKey = key;
          VLGovCommandEngine.lastHandledStamp = now;

          setTimeout(() => {
            const handledCore = VLGovCommandEngine.processCommand(phrase, isRadioMsg);
            if (!handledCore && window.VLGovVehAndDocsController) {
              VLGovVehAndDocsController.processVehicleAndDocCommand(phrase, isRadioMsg);
            }
          }, 140);
        };

        VLChat.addMessage._govCmdCoreHooked = true;
      };
      bind();
    },
  };

  window.VLGovCommandEngine = VLGovCommandEngine;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovCommandEngine.init());
  } else {
    VLGovCommandEngine.init();
  }
})();
