(function () {
  'use strict';

  function normStr(s) {
    return String(s || '').toLowerCase().replace(/ё/g, 'е').trim();
  }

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
    lineupAnchor: { x: -3890, y: -265 },
    lastProcessedHash: '',
    lastProcessedTime: 0,

    init() {
      this.syncGovLeaderDefaults();
      this.patchCharacterRenderAndNav();
      this.hookChatAndRadio();
      this.startEscortAndDrillLoop();
    },

    // Гарантируем, что у 10 ранга (Губернатор) в VLGovFaction включены все права (включая отдел и выговоры)
    syncGovLeaderDefaults() {
      const sync = () => {
        if (!window.VLGovFaction || !VLGovFaction.rankPermissions) {
          setTimeout(sync, 60);
          return;
        }
        const maxR = VLGovFaction.getMaxRank ? VLGovFaction.getMaxRank() : 10;
        if (!VLGovFaction.rankPermissions[maxR]) VLGovFaction.rankPermissions[maxR] = {};
        [
          'cuff', 'escort', 'give_lic', 'take_lic', 'give_wanted', 'clear_wanted', 'dismiss_other',
          'dismiss', 'invite', 'demote', 'promote', 'change_uniform', 'change_epaulettes',
          'change_tag', 'change_dept', 'warn_give', 'warn_remove', 'dep_chat', 'gov_wave',
          'warehouse', 'bonus', 'respawn_cars',
        ].forEach((k) => {
          VLGovFaction.rankPermissions[maxR][k] = true;
        });
      };
      sync();
    },

    getPlayer() {
      return window.VLCharacters?.player || window.VLCore?.player || null;
    },

    isSupremeRuler(entity) {
      if (!entity) return false;
      const fid = String(entity.factionId || '').toLowerCase();
      const rank = Number(entity.factionRank) || 0;
      const maxGov = window.VLGovFaction?.getMaxRank ? VLGovFaction.getMaxRank() : 10;
      return (fid === 'gov' && rank >= maxGov) || (fid === 'fsb' && rank >= 10);
    },

    // Единая проверка прав бота/игрока напрямую из планшета VLGovFaction (и VLFactionSystem для других орг)
    hasRankPermission(entity, permKey, fallbackMinRank) {
      if (!entity || !entity.factionId) return false;
      if (this.isSupremeRuler(entity)) return true;

      const rank = Number(entity.factionRank) || 1;
      if (entity.factionId === 'gov' && window.VLGovFaction) {
        if (rank >= VLGovFaction.getMaxRank()) return true;
        // Проверяем настройку ранга (если лидер включил право на этом или более младшем ранге — доступно)
        for (let r = rank; r >= 1; r--) {
          const pMap = VLGovFaction.rankPermissions?.[r];
          if (pMap && typeof pMap[permKey] === 'boolean') {
            return pMap[permKey];
          }
        }
      }

      const fData = window.VLFactionSystem?.factions?.[entity.factionId];
      if (fData && fData.rankPermissions) {
        for (let r = rank; r >= 1; r--) {
          const perms = fData.rankPermissions[r];
          if (perms && typeof perms[permKey] === 'boolean') return perms[permKey];
        }
      }

      return rank >= (fallbackMinRank || 8);
    },

    getCommanderTitle(commander) {
      if (!commander) return 'начальник';
      if (commander.factionId === 'gov' && window.VLGovFaction?.ranks?.[commander.factionRank]) {
        return VLGovFaction.ranks[commander.factionRank];
      }
      if (commander.factionRankTitle) return commander.factionRankTitle;
      return commander.statusBadge || 'начальник';
    },

    botReply(bot, text, viaRadio) {
      if (!window.VLChat) return;
      const rTitle = (bot.factionId === 'gov' && window.VLGovFaction?.ranks?.[bot.factionRank])
        ? VLGovFaction.ranks[bot.factionRank]
        : (bot.factionRankTitle || (bot.factionRank + ' ранг'));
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

    // Универсальный резолвер адресации (читает отделы и ранги напрямую из VLGovFaction!)
    resolveAddressedBots(rawText, commander, viaRadio) {
      const npcs = Array.isArray(window.VLCharacters?.npcs) ? VLCharacters.npcs : [];
      const p = this.getPlayer() || { x: 0, y: 0 };
      const low = normStr(rawText);
      const supreme = this.isSupremeRuler(commander);

      const candidates = npcs.filter((b) => {
        if (!b || !b.factionId) return false;
        if (!supreme && b.factionId !== commander.factionId) return false;
        // Если бот сидит с игроком в одной машине — он всегда в зоне слышимости
        const sameCar = b.inVehicleUid && window.VLVehicleManager?.currentVehicle?.uid === b.inVehicleUid;
        if (!viaRadio && !sameCar && Math.hypot((b.x || 0) - (p.x || 0), (b.y || 0) - (p.y || 0)) > 650) return false;
        return true;
      });

      if (!candidates.length) return [];

      // 1. Отделы (динамически из VLGovFaction.departments!)
      const matchedDepts = new Set();
      if (window.VLGovFaction && Array.isArray(VLGovFaction.departments)) {
        VLGovFaction.departments.forEach((dObj) => {
          const dLow = normStr(dObj.name);
          if (dLow && low.includes(dLow)) matchedDepts.add(dLow);
        });
      }
      candidates.forEach((b) => {
        if (b.factionDept && low.includes(normStr(b.factionDept))) {
          matchedDepts.add(normStr(b.factionDept));
        }
      });

      if (matchedDepts.size > 0) {
        return candidates.filter((b) => matchedDepts.has(normStr(b.factionDept)));
      }

      // 2. Старший состав (7+) / Младший состав (1–6)
      if (/старш\w*\s+состав/.test(low)) {
        return candidates.filter((b) => (Number(b.factionRank) || 1) >= 7);
      }
      if (/младш\w*\s+состав/.test(low)) {
        return candidates.filter((b) => (Number(b.factionRank) || 1) <= 6);
      }

      // 3. Звания и ранги (динамически из VLGovFaction.ranks!)
      const matchedRanks = new Set();
      if (window.VLGovFaction && VLGovFaction.ranks) {
        Object.entries(VLGovFaction.ranks).forEach(([rKey, rTitle]) => {
          const forms = buildRankForms(rTitle);
          if (forms.some((f) => new RegExp('(^|\\s)' + f + '(\\s|$|[!?.,])', 'i').test(low))) {
            matchedRanks.add(Number(rKey));
          }
        });
      }

      if (matchedRanks.size > 0) {
        return candidates.filter((b) => matchedRanks.has(Number(b.factionRank)));
      }

      // 4. Все / Состав / Сотрудники / Общие строевые команды
      if (/(^|\s)(все|всем|состав|сотрудник\w*|строй|здравия желаю|смирно|вольно|закончить тренировку|принять упор)(\s|$|[!?.,])/.test(low)) {
        return candidates;
      }

      // 5. Личное обращение по имени, фамилии или ID (берём имя ДО глагола действия!)
      const verbSplit = rawText.split(/\b(повыс\w*|пониз\w*|увол\w*|прим\w*|выдай|сними|смени|покажи|предъяви|пригони|сядь|едем|включи|выключи|останови|отпусти|выйди|отправляйся|забери|принеси|передай|в\s+строй|шаг|покинуть|наден\w*|вед\w*)\b/i);
      const beforeVerb = verbSplit[0] || '';
      const personalBefore = this.findBotByNameInText(beforeVerb, candidates);
      if (personalBefore) return [personalBefore];

      const personalAny = this.findBotByNameInText(rawText, candidates);
      if (personalAny) return [personalAny];

      // 6. Если в строю уже стоят боты
      const inLineup = candidates.filter((b) => b.inGovLineup);
      if (inLineup.length > 0 && /(упор|честь|смирно|вольно|здравия|тренировк|окончен|шаг)/.test(low)) {
        return inLineup;
      }

      // 7. Если игрок в машине — водитель этой машины является исполнителем
      const curVeh = window.VLVehicleManager?.currentVehicle;
      if (curVeh) {
        const driverBot = candidates.find((b) => b.inVehicleUid === curVeh.uid && b.inVehicleSeat === 0);
        if (driverBot) return [driverBot];
      }

      // 8. Ближайший сотрудник в пределах 260px
      if (!viaRadio) {
        let nearest = null;
        let bestD = 260;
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

    // Проверка субординации (без спама дубликатами!)
    checkSubordination(commander, bot, viaRadio) {
      if (this.isSupremeRuler(commander)) return true;

      const cmdRank = Number(commander.factionRank) || 1;
      const botRank = Number(bot.factionRank) || 1;

      if (cmdRank > botRank) return true;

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
          this.botReply(bot, 'Отставить! Я старше вас по званию, вы не можете отдавать мне приказы.', viaRadio);
        }
        return false;
      }

      this.botReply(bot, 'Мы с вами в одном звании, приказывать мне вы не можете.', viaRadio);
      return false;
    },
    // =========================================================================
    // СКРЫТИЕ НИКОВ И СПРАЙТОВ БОТОВ В МАШИНЕ + АНТИ-ТОЛКОТНЯ В СТРОЮ + АНИМАЦИИ
    // =========================================================================
    patchCharacterRenderAndNav() {
      const patchRender = () => {
        if (!window.VLCharacterRenderer || typeof VLCharacterRenderer.drawEntity !== 'function') {
          setTimeout(patchRender, 50);
          return;
        }
        if (VLCharacterRenderer.drawEntity._govFullPatched) return;

        const origDraw = VLCharacterRenderer.drawEntity.bind(VLCharacterRenderer);
        VLCharacterRenderer.drawEntity = function (ctx, entity, sx, sy) {
          // Скрываем спрайт и ник бота на улице, когда он сидит внутри машины!
          if (entity && entity.inVehicleUid) {
            return;
          }

          if (!entity || !entity.drillAnim) {
            return origDraw(ctx, entity, sx, sy);
          }

          const t = performance.now() * 0.0055;
          const anim = entity.drillAnim;

          if (anim === 'pushups') {
            const bob = Math.abs(Math.sin(t)) * 5;
            ctx.save();
            ctx.translate(sx, sy - 6 + bob);
            ctx.rotate(entity.dir === 'left' ? -1.42 : 1.42);
            origDraw(ctx, entity, 0, 16);
            ctx.restore();
            return;
          }

          if (anim === 'squats') {
            const squatOffset = Math.abs(Math.sin(t)) * 10;
            origDraw(ctx, entity, sx, sy + squatOffset);
            return;
          }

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
        VLCharacterRenderer.drawEntity._govFullPatched = true;
      };
      patchRender();

      // Отключаем расталкивание между ботами, когда они идут в строй или стоят в строю
      const patchNav = () => {
        if (!window.VLNpcNavigation || typeof VLNpcNavigation.resolvePersonSeparation !== 'function') {
          setTimeout(patchNav, 60);
          return;
        }
        if (VLNpcNavigation.resolvePersonSeparation._lineupSafe) return;

        const origSep = VLNpcNavigation.resolvePersonSeparation.bind(VLNpcNavigation);
        VLNpcNavigation.resolvePersonSeparation = function (npc, dt) {
          if (npc && (npc.inGovLineup || npc.lineupGoal || npc.inVehicleUid)) return;
          return origSep(npc, dt);
        };
        VLNpcNavigation.resolvePersonSeparation._lineupSafe = true;
      };
      patchNav();
    },

    startEscortAndDrillLoop() {
      let lastT = performance.now();
      const stepLoop = (now) => {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;

        const npcs = Array.isArray(window.VLCharacters?.npcs) ? VLCharacters.npcs : [];

        npcs.forEach((npc) => {
          if (!npc || npc.inVehicleUid) return;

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

          if (npc.lineupGoal) {
            const dx = npc.lineupGoal.x - (npc.x || 0);
            const dy = npc.lineupGoal.y - (npc.y || 0);
            const dist = Math.hypot(dx, dy);
            if (dist > 3.5) {
              npc.x += (dx / dist) * 88 * dt;
              npc.y += (dy / dist) * 88 * dt;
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

    // Поиск цели действия ПОСЛЕ глагола (например: "Василиса, повысь Сидоров" -> цель Сидоров)
    findTargetPersonAfterVerb(rawText, executorBot) {
      const p = this.getPlayer();
      const npcs = Array.isArray(window.VLCharacters?.npcs) ? VLCharacters.npcs : [];
      const low = normStr(rawText);

      if (/(^|\s)(мне|меня|мной)(\s|$|[!?.,])/.test(low) && p) {
        return p;
      }

      const verbMatch = rawText.match(/\b(повыс\w*|пониз\w*|увол\w*|прим\w*|принят\w*|выдай|выдать|сними|снять|смени\w*|покажи|предъяви|наден\w*|вед\w*|изым\w*|забер\w*)\b([\s\S]*)$/i);
      const afterVerb = verbMatch ? verbMatch[2] : rawText;

      const pool = npcs.filter((n) => n && n !== executorBot);
      const foundAfter = this.findBotByNameInText(afterVerb, pool);
      if (foundAfter) return foundAfter;

      const foundAny = this.findBotByNameInText(rawText, pool);
      if (foundAny) return foundAny;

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

    processCommand(rawText, viaRadio) {
      const commander = this.getPlayer();
      if (!commander || !commander.factionId) return false;
      if (commander.factionId !== 'gov' && !this.isSupremeRuler(commander)) return false;

      const low = normStr(rawText);
      const bots = this.resolveAddressedBots(rawText, commander, viaRadio);
      if (!bots.length) return false;

      const isDrillOrFactionCmd =
        /(в\s+строй|^строй\b|упор\s+лежа|упор\s+сидя|закончить\s+тренировк|отдать\s+честь|здравия\s+желаю|смирно|вольно|покинуть\s+строй|строй\s+окончен|шаг\s+вперед|покажи\s+(удостоверен|ксив|паспорт|мед|лиценз|права|трудов)|увол\w*\b|прим\w*\b|принят\w*\b|смени\w*\s+(форму|тэг|тег|отдел|погоны)|повыс\w*\b|пониз\w*\b|выда\w*\s+выговор|сним\w*\s+выговор|в\s+розыск|сним\w*\s+розыск|наден\w*\s+наручники|сним\w*\s+наручники|вед\w*\s+за\s+собой|останови\s+конвой|выда\w*\s+лиценз|забер\w*\s+лиценз|изым\w*\s+лиценз)/.test(low);

      if (!isDrillOrFactionCmd) return false;

      // Проверяем субординацию: при нарушении выговор выдаёт только первый старший сотрудник (без спама)
      const validBots = [];
      for (let i = 0; i < bots.length; i++) {
        if (this.checkSubordination(commander, bots[i], viaRadio)) {
          validBots.push(bots[i]);
        } else if (Number(commander.factionRank) < Number(bots[i].factionRank)) {
          return true;
        }
      }
      if (!validBots.length) return true;

      const cmdTitle = this.getCommanderTitle(commander);

      // 1. СТРОЕВЫЕ КОМАНДЫ
      if (/(^|\s)(в\s+строй|строй)(\s|$|[!?.,])/.test(low) && !low.includes('покинуть') && !low.includes('окончен')) {
        const spacing = 42;
        const baseX = commander.y < -310 ? this.lineupAnchor.x : (commander.x - ((validBots.length - 1) * spacing * 0.5));
        const baseY = commander.y < -310 ? this.lineupAnchor.y : Math.max(-295, commander.y - 58);

        validBots.forEach((b, idx) => {
          b.aiHold = true;
          b.aiFollow = false;
          b.inGovLineup = true;
          b.drillAnim = null;
          b.lineupGoal = { x: Math.round(baseX + idx * spacing), y: Math.round(baseY), faceDir: 'down' };
        });
        this.botReply(validBots[0], 'Есть, товарищ ' + cmdTitle + '! Становимся в строй!', viaRadio);
        return true;
      }

      if (low.includes('упор лежа')) {
        validBots.forEach((b) => { b.aiHold = true; b.drillAnim = 'pushups'; });
        this.botMe(validBots[0], 'и строй приняли упор лёжа и приступили к отжиманиям.');
        return true;
      }

      if (low.includes('упор сидя')) {
        validBots.forEach((b) => { b.aiHold = true; b.drillAnim = 'squats'; });
        this.botMe(validBots[0], 'и строй приняли упор сидя и приступили к приседаниям.');
        return true;
      }

      if (low.includes('закончить тренировк')) {
        validBots.forEach((b) => { b.drillAnim = null; });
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
        validBots.forEach((b) => { b.aiHold = true; b.drillAnim = null; this.botMe(b, 'встал в стойку смирно.'); });
        return true;
      }

      if (/(^|\s)вольно(\s|$|[!?.,])/.test(low)) {
        validBots.forEach((b) => { b.drillAnim = null; this.botMe(b, 'принял положение вольно.'); });
        return true;
      }

      if (low.includes('шаг вперед')) {
        validBots.forEach((b) => {
          b.aiHold = true;
          b.lineupGoal = { x: b.x, y: b.y + 30, faceDir: 'down' };
          this.botMe(b, 'сделал строевой шаг вперёд из строя.');
        });
        return true;
      }

      if (low.includes('покинуть строй')) {
        validBots.forEach((b) => {
          b.inGovLineup = false;
          b.lineupGoal = null;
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
          b.lineupGoal = null;
          b.drillAnim = null;
          b.aiHold = false;
          b.aiTimer = 0.2;
        });
        this.botReply(validBots[0], 'Есть, товарищ ' + cmdTitle + '! Строй окончен, расходимся!', viaRadio);
        return true;
      }

      // 2. ФРАКЦИОННЫЕ И КАДРОВЫЕ КОМАНДЫ
      const execBot = validBots[0];

      if (/(покажи|предъяви)\s+(удостоверен|ксив|паспорт|мед|лиценз|права|трудов)/.test(low)) {
        const recipient = this.findTargetPersonAfterVerb(rawText, execBot) || commander;
        const toPlayer = recipient === commander;
        execBot.aiHold = true;
        execBot.drillAnim = 'salute';
        setTimeout(() => { execBot.drillAnim = null; }, 2200);

        if (low.includes('удостоверен') || low.includes('ксив')) {
          this.botMe(execBot, 'достал служебное удостоверение и предъявил его.');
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

      if (/(^|\s)увол\w*\b/.test(low)) {
        const target = this.findTargetPersonAfterVerb(rawText, execBot);
        if (!target || !target.factionId) {
          this.botReply(execBot, 'Укажите сотрудника для увольнения.', viaRadio);
          return true;
        }
        const isOtherOrg = target.factionId !== execBot.factionId;
        if (!this.hasRankPermission(execBot, isOtherOrg ? 'dismiss_other' : 'dismiss', 9)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const prevFrac = target.factionName || target.factionId;
        if (target.factionId === 'gov' && window.VLGovFaction) {
          VLGovFaction.dismissFromGov(target, 'Уволен по приказу ' + cmdTitle);
        } else if (window.VLFactionSystem?.dismissMember) {
          VLFactionSystem.dismissMember(target, 'Уволен по приказу ' + cmdTitle);
        } else {
          target.factionId = null; target.factionName = null; target.factionRank = 0; target.badge = 'Гражданин';
        }
        this.botReply(execBot, 'Есть! Сотрудник ' + (target._realName || target.name) + ' уволен из «' + prevFrac + '».', viaRadio);
        return true;
      }

      if (/(^|\s)(прим\w*|принят\w*)\b/.test(low)) {
        if (!this.hasRankPermission(execBot, 'invite', 8)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonAfterVerb(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Укажите гражданина для принятия во фракцию.', viaRadio);
          return true;
        }
        if (execBot.factionId === 'gov' && window.VLGovFaction) {
          VLGovFaction.hireIntoGov(target);
        } else if (window.VLNpcManager?.setBotFaction && target !== commander) {
          VLNpcManager.setBotFaction(target.id, execBot.factionId, 1);
        }
        this.botReply(execBot, 'Есть! Гражданин ' + (target._realName || target.name) + ' принят на 1 ранг.', viaRadio);
        return true;
      }

      if (/(^|\s)(повыс\w*|пониз\w*)\b/.test(low)) {
        const isUp = /повыс/.test(low);
        if (!this.hasRankPermission(execBot, isUp ? 'promote' : 'demote', 8)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonAfterVerb(rawText, execBot);
        if (!target || !target.factionId) {
          this.botReply(execBot, 'Укажите сотрудника для изменения ранга.', viaRadio);
          return true;
        }
        const maxR = (target.factionId === 'gov' && window.VLGovFaction) ? VLGovFaction.getMaxRank() : 10;
        const newRank = Math.max(1, Math.min(maxR, (Number(target.factionRank) || 1) + (isUp ? 1 : -1)));
        if (target.factionId === 'gov' && window.VLGovFaction) {
          VLGovFaction.applyRankToMember(target, newRank);
          if (VLGovFaction.isOpen) VLGovFaction.render();
        } else if (window.VLNpcManager?.setBotFaction && target !== commander) {
          VLNpcManager.setBotFaction(target.id, target.factionId, newRank);
        } else {
          target.factionRank = newRank;
        }
        const rName = (target.factionId === 'gov' && window.VLGovFaction?.ranks?.[newRank]) || (newRank + ' ранг');
        this.botReply(execBot, 'Есть! Сотрудник ' + (target._realName || target.name) + ' ' + (isUp ? 'повышен' : 'понижен') + ' до ранга: ' + rName + ' [' + newRank + '].', viaRadio);
        return true;
      }

      if (/(выда\w*|сним\w*)\s+выговор/.test(low)) {
        const isGive = /выда/.test(low);
        if (!this.hasRankPermission(execBot, isGive ? 'warn_give' : 'warn_remove', 8)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonAfterVerb(rawText, execBot);
        if (!target || !target.factionId) {
          this.botReply(execBot, 'Укажите сотрудника.', viaRadio);
          return true;
        }
        target.factionWarns = Math.max(0, (Number(target.factionWarns) || 0) + (isGive ? 1 : -1));
        if (window.VLGovFaction?.isOpen) VLGovFaction.render();
        this.botReply(execBot, 'Есть! ' + (isGive ? 'Выдан выговор' : 'Снят выговор') + ' сотруднику ' + (target._realName || target.name) + ' (' + target.factionWarns + '/3).', viaRadio);
        return true;
      }

      if (/смени\w*\s+(форму|тэг|тег|отдел|погоны)/.test(low)) {
        const target = this.findTargetPersonAfterVerb(rawText, execBot) || execBot;
        if (low.includes('форму')) {
          if (!this.hasRankPermission(execBot, 'change_uniform', 8)) {
            this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
            return true;
          }
          const skinMatch = low.match(/форму\s+([a-z0-9_]+)/i);
          const skinKey = skinMatch ? skinMatch[1] : 'suit';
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
          let foundDept = null;
          if (window.VLGovFaction && Array.isArray(VLGovFaction.departments)) {
            const dObj = VLGovFaction.departments.find((d) => low.includes(normStr(d.name)));
            if (dObj) foundDept = dObj.name;
          }
          if (foundDept) {
            target.factionDept = foundDept;
            if (window.VLGovFaction?.isOpen) VLGovFaction.render();
            this.botReply(execBot, 'Есть! Сотруднику ' + (target._realName || target.name) + ' установлен отдел «' + foundDept + '».', viaRadio);
          } else {
            this.botReply(execBot, 'Укажите существующий отдел из списка организации.', viaRadio);
          }
          return true;
        }
        if (low.includes('тэг') || low.includes('тег')) {
          if (!this.hasRankPermission(execBot, 'change_tag', 8)) {
            this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
            return true;
          }
          const tagPart = rawText.split(/тэг|тег/i)[1]?.trim() || 'Сотрудник';
          target.factionTag = tagPart;
          if (window.VLGovFaction?.isOpen) VLGovFaction.render();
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

      // 3. СИЛОВЫЕ И ЛИЦЕНЗИОННЫЕ ДЕЙСТВИЯ
      if (low.includes('в розыск') || /сним\w*\s+розыск/.test(low)) {
        const isAdd = low.includes('в розыск');
        if (!this.hasRankPermission(execBot, isAdd ? 'give_wanted' : 'clear_wanted', 4)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonAfterVerb(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Укажите гражданина.', viaRadio);
          return true;
        }
        const lvlMatch = rawText.match(/\b([1-6])\b/);
        const lvl = isAdd ? (lvlMatch ? Number(lvlMatch[1]) : 3) : 0;
        target.wanted = lvl;
        this.botReply(execBot, isAdd ? ('Есть! Гражданин ' + (target._realName || target.name) + ' объявлен в розыск (' + lvl + ' ур.).') : ('Есть! Розыск с гражданина ' + (target._realName || target.name) + ' снят.'), viaRadio);
        return true;
      }

      if (/наден\w*\s+наручники/.test(low) || /сним\w*\s+наручники/.test(low)) {
        const isCuff = /наден/.test(low);
        if (!this.hasRankPermission(execBot, 'cuff', 2)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonAfterVerb(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Не вижу гражданина рядом.', viaRadio);
          return true;
        }
        target.isHandcuffed = isCuff;
        target.aiHold = isCuff;
        this.botMe(execBot, (isCuff ? 'щёлкнул наручниками на запястьях ' : 'снял наручники с ') + (target._realName || target.name) + '.');
        return true;
      }

      if (/вед\w*\s+за\s+собой/.test(low)) {
        if (!this.hasRankPermission(execBot, 'escort', 2)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonAfterVerb(rawText, execBot);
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

      if (/(выда\w*|забер\w*|изым\w*)\s+лиценз/.test(low)) {
        const isGive = /выда/.test(low);
        if (!this.hasRankPermission(execBot, isGive ? 'give_lic' : 'take_lic', 5)) {
          this.botReply(execBot, 'Виноват, мне не доступно это по рангу.', viaRadio);
          return true;
        }
        const target = this.findTargetPersonAfterVerb(rawText, execBot);
        if (!target) {
          this.botReply(execBot, 'Укажите гражданина.', viaRadio);
          return true;
        }
        if (window.VLDocuments?.ensureEntityDocs) {
          const docs = VLDocuments.ensureEntityDocs(target);
          if (docs?.licenses) {
            if (low.includes('оружи')) docs.licenses.weapon = isGive ? '02.01.2027' : null;
            else if (low.includes('рыб') || low.includes('водн')) docs.licenses.water = isGive ? '02.01.2027' : null;
            else docs.licenses.catB = isGive ? '02.01.2027' : null;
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
          // Строго игнорируем ответы ботов [100+], действия * и системные сообщения
          if (raw.startsWith('*') || raw.startsWith('[Система]') || raw.startsWith('[NPC]') || raw.startsWith('[Фракция]')) return;
          if (/\[1\d\d+\]/.test(raw)) return;

          const isRadioMsg = raw.startsWith('[R]') || raw.startsWith('[Рация]');
          let phrase = raw;
          const sayIdx = raw.indexOf('говорит:');
          const lastColon = raw.lastIndexOf(':');
          if (sayIdx !== -1) phrase = raw.slice(sayIdx + 8).trim();
          else if (isRadioMsg && lastColon !== -1) phrase = raw.slice(lastColon + 1).trim();

          if (!phrase) return;

          // Жёсткая дедупликация по тексту команды, чтобы ни одна команда не сработала дважды
          const now = Date.now();
          const cleanHash = normStr(phrase);
          if (VLGovCommandEngine.lastProcessedHash === cleanHash && now - VLGovCommandEngine.lastProcessedTime < 750) {
            return;
          }
          VLGovCommandEngine.lastProcessedHash = cleanHash;
          VLGovCommandEngine.lastProcessedTime = now;

          setTimeout(() => {
            const handledCore = VLGovCommandEngine.processCommand(phrase, isRadioMsg);
            if (!handledCore && window.VLGovVehAndDocsController) {
              VLGovVehAndDocsController.processVehicleAndDocCommand(phrase, isRadioMsg);
            }
          }, 120);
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
