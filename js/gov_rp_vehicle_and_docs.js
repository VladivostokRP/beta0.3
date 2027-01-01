(function () {
  'use strict';

  function normStr(s) {
    return String(s || '').toLowerCase().replace(/ё/g, 'е').trim();
  }

  // Соответствие названий машин и минимальных рангов автопарка Правительства
  const GOV_MODEL_ALIASES = [
    { id: 'aurus_senat', name: 'Aurus Senat Limousine', minRank: 9, keys: ['аурус', 'aurus', 'сенат', 'senat', 'лимузин'] },
    { id: 'maybach_s680', name: 'Mercedes-Maybach S680', minRank: 7, keys: ['майбах', 'maybach', 'мерседес', 'mercedes', 's680', 's-class'] },
    { id: 'escalade_v', name: 'Cadillac Escalade V', minRank: 5, keys: ['кадиллак', 'cadillac', 'эскалейд', 'escalade'] },
    { id: 'lc300', name: 'Toyota Land Cruiser 300', minRank: 3, keys: ['крузак', 'тойота', 'toyota', 'land cruiser', 'lc300', '300'] },
    { id: 'bmw_8gc', name: 'BMW 8 Series Gran Coupe', minRank: 2, keys: ['бмв', 'bmw', 'восьмерк', 'gran coupe', '8gc'] },
  ];

  const VLGovVehAndDocsController = {
    autopilotTasks: [], // Активные задачи автопилота: { veh, driver, targetX, targetY, mode: 'drive_with_player' | 'patrol_solo', companions }

    init() {
      this.startAutopilotLoop();
    },

    findGovModelByQuery(rawText) {
      const low = normStr(rawText);
      for (let i = 0; i < GOV_MODEL_ALIASES.length; i++) {
        const m = GOV_MODEL_ALIASES[i];
        if (m.keys.some((k) => low.includes(k))) {
          return m;
        }
      }
      return null;
    },

    getNearestGovVehicle(x, y, maxDist) {
      const list = Array.isArray(window.VLVehicleManager?.spawnedVehicles)
        ? VLVehicleManager.spawnedVehicles
        : [];
      let best = null;
      let bestD = Number.isFinite(maxDist) ? maxDist : 320;

      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        if (!v) continue;
        const d = Math.hypot((v.x || 0) - x, (v.y || 0) - y);
        if (d < bestD) {
          bestD = d;
          best = v;
        }
      }
      return best;
    },

    seatBotIntoVehicle(bot, veh, preferredSeatIdx) {
      if (!bot || !veh || !window.VLVehicleManager) return -1;
      const totalSeats = Array.isArray(veh.seatNames) ? veh.seatNames.length : 4;
      if (!Array.isArray(veh.occupants)) veh.occupants = new Array(totalSeats).fill(null);
      while (veh.occupants.length < totalSeats) veh.occupants.push(null);

      // Если бот уже сидит в этой машине — освобождаем старое место
      for (let i = 0; i < veh.occupants.length; i++) {
        if (veh.occupants[i] && veh.occupants[i].id === bot.id) {
          veh.occupants[i] = null;
        }
      }

      let chosenSeat = -1;
      if (Number.isFinite(preferredSeatIdx) && preferredSeatIdx >= 0 && preferredSeatIdx < totalSeats && !veh.occupants[preferredSeatIdx]) {
        chosenSeat = preferredSeatIdx;
      } else {
        for (let i = 0; i < totalSeats; i++) {
          if (!veh.occupants[i]) {
            chosenSeat = i;
            break;
          }
        }
      }

      if (chosenSeat === -1) return -1;

      veh.occupants[chosenSeat] = {
        id: bot.id,
        name: bot._realName || bot.name,
        isPlayer: false,
      };
      bot.inVehicleUid = veh.uid;
      bot.inVehicleSeat = chosenSeat;
      bot.aiHold = true;
      bot.aiFollow = false;
      bot.x = veh.x;
      bot.y = veh.y;

      if (chosenSeat === 0) {
        veh.engineOn = true;
        if (!veh.lightMode) veh.lightMode = 1;
      }
      return chosenSeat;
    },

    removeBotFromVehicle(bot) {
      if (!bot || !window.VLVehicleManager) return false;
      const list = VLVehicleManager.spawnedVehicles || [];
      let exited = false;
      list.forEach((v) => {
        if (!v || !Array.isArray(v.occupants)) return;
        for (let i = 0; i < v.occupants.length; i++) {
          if (v.occupants[i] && v.occupants[i].id === bot.id) {
            v.occupants[i] = null;
            bot.x = v.x + (i % 2 === 0 ? -36 : 36);
            bot.y = v.y + 38;
            exited = true;
          }
        }
      });
      bot.inVehicleUid = null;
      bot.inVehicleSeat = null;
      bot.aiHold = false;
      return exited;
    },

    parseCoordsXY(rawText) {
      const m = String(rawText || '').match(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/);
      if (!m) return null;
      return { x: Number(m[1]), y: Number(m[2]) };
    },

    findAllMentionedBots(rawText, excludeBot) {
      const npcs = Array.isArray(window.VLCharacters?.npcs) ? VLCharacters.npcs : [];
      const low = normStr(rawText);
      const found = [];

      npcs.forEach((b) => {
        if (!b || b === excludeBot || !b.factionId) return;
        const full = normStr(b._realName || b.name);
        const parts = full.split(/\s+/);
        const ln = parts[1] || '';
        const lnStem = ln.length >= 4 ? ln.replace(/(ова|ева|ина|ая|ов|ев|ин|ий|ый|ой)$/i, '') : '';
        if ((full && low.includes(full)) || (lnStem.length >= 3 && low.includes(lnStem))) {
          found.push(b);
        }
      });
      return found;
    },

    // =========================================================================
    // АВТОПИЛОТ СЛУЖЕБНОГО АВТОМОБИЛЯ В РЕАЛЬНОМ ВРЕМЕНИ
    // =========================================================================
    startAutopilotLoop() {
      let lastT = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;

        const p = window.VLCore?.player;
        const vm = window.VLVehicleManager;

        for (let i = this.autopilotTasks.length - 1; i >= 0; i--) {
          const task = this.autopilotTasks[i];
          const { veh, driver, targetX, targetY, mode, companions } = task;

          if (!veh || !driver || !driver.inVehicleUid || driver.inVehicleUid !== veh.uid) {
            this.autopilotTasks.splice(i, 1);
            continue;
          }

          const dx = targetX - veh.x;
          const dy = targetY - veh.y;
          const dist = Math.hypot(dx, dy);

          if (dist <= 16) {
            veh.vx = 0;
            veh.vy = 0;
            veh.braking = true;

            if (window.VLGovCommandEngine) {
              VLGovCommandEngine.botReply(driver, 'Мы приехали!', false);
            }

            if (mode === 'patrol_solo') {
              // После прибытия на точку автономного патруля водитель и напарники выходят из машины
              setTimeout(() => {
                this.removeBotFromVehicle(driver);
                (companions || []).forEach((c) => this.removeBotFromVehicle(c));
              }, 900);
            }

            this.autopilotTasks.splice(i, 1);
            continue;
          }

          veh.engineOn = true;
          veh.braking = false;
          const speed = 260;
          const vx = (dx / dist) * speed;
          const vy = (dy / dist) * speed;

          veh.dir = vx < -5 ? 'left' : (vx > 5 ? 'right' : veh.dir);
          veh.vx = vx;
          veh.vy = vy;
          veh.x += vx * dt;
          veh.y += vy * dt;

          const depthObj = window.VLDepthWorld?.getObjectById?.(veh.uid);
          if (depthObj) {
            depthObj.x = veh.x;
            depthObj.y = veh.y;
          }

          // Синхронизируем координаты всех пассажиров-ботов и игрока (если игрок в этой машине)
          driver.x = veh.x;
          driver.y = veh.y;
          (companions || []).forEach((c) => {
            c.x = veh.x;
            c.y = veh.y;
          });

          if (p && vm?.currentVehicle === veh) {
            p.x = veh.x;
            p.y = veh.y;
          }
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
    processVehicleAndDocCommand(rawText, viaRadio) {
      const core = window.VLGovCommandEngine;
      if (!core) return false;

      const commander = core.getPlayer();
      if (!commander || !commander.factionId) return false;
      if (commander.factionId !== 'gov' && !core.isSupremeRuler(commander)) return false;

      const low = normStr(rawText);
      const bots = core.resolveAddressedBots(rawText, commander, viaRadio);
      if (!bots.length) return false;

      const validBots = bots.filter((b) => core.checkSubordination(commander, b, viaRadio));
      if (!validBots.length) return true;

      const execBot = validBots[0];
      const cmdTitle = core.getCommanderTitle(commander);
      const cmdFullName = commander.name || commander.shortName || 'Сотрудник';

      // =======================================================================
      // 1. ПРИГОНИ МАШИНУ [МАРКА] (проверка ранга из автопарка Правительства)
      // =======================================================================
      if (low.includes('пригони машин') || low.includes('пригони авто')) {
        const spec = this.findGovModelByQuery(rawText);
        if (!spec) {
          core.botReply(execBot, 'Уточните марку автомобиля из автопарка Правительства (Aurus, Maybach, Escalade, Land Cruiser 300, BMW 8).', viaRadio);
          return true;
        }
        const botRank = Number(execBot.factionRank) || 1;
        if (botRank < spec.minRank) {
          core.botReply(execBot, 'Виноват, мне не доступно это по рангу (автомобиль «' + spec.name + '» доступен с ' + spec.minRank + ' ранга).', viaRadio);
          return true;
        }
        if (window.VLVehicleManager && typeof VLVehicleManager.spawnVehicle === 'function') {
          const spawnX = Math.round((commander.x || 0) + 135);
          const spawnY = Math.max(-135, Math.min(295, Math.round((commander.y || 0) + 45)));
          const veh = VLVehicleManager.spawnVehicle({
            modelId: spec.id,
            x: spawnX,
            y: spawnY,
            dir: 'left',
            color: '#0f172a',
            category: 'government',
            engineOn: true,
            locked: false,
            sirenOn: false,
          });
          if (veh && window.VLGovFleet?.makeGovPlate) {
            veh.plate = VLGovFleet.makeGovPlate();
          }
          core.botReply(execBot, 'Есть, товарищ ' + cmdTitle + '! Подал «' + spec.name + '» прямо к вам.', viaRadio);
        }
        return true;
      }

      // =======================================================================
      // 2. ПОСАДКА / ВЫСАДКА БОТА В МАШИНУ (РУЛЬ, ПЕРЕДНЕЕ, ЗАДНЕЕ, ВЫЙДИ)
      // =======================================================================
      if (low.includes('сядь за руль')) {
        const veh = window.VLVehicleManager?.currentVehicle || this.getNearestGovVehicle(execBot.x, execBot.y, 380);
        if (!veh) {
          core.botReply(execBot, 'Рядом нет служебного автомобиля.', viaRadio);
          return true;
        }
        const seat = this.seatBotIntoVehicle(execBot, veh, 0);
        if (seat === 0) {
          core.botReply(execBot, 'Есть! Сел за руль, жду указаний.', viaRadio);
        } else {
          core.botReply(execBot, 'Водительское место уже занято.', viaRadio);
        }
        return true;
      }

      if (low.includes('сядь на переднее') || low.includes('на переднее пассажирское')) {
        const veh = window.VLVehicleManager?.currentVehicle || this.getNearestGovVehicle(execBot.x, execBot.y, 380);
        if (!veh) {
          core.botReply(execBot, 'Рядом нет автомобиля.', viaRadio);
          return true;
        }
        const seat = this.seatBotIntoVehicle(execBot, veh, 1);
        core.botReply(execBot, seat === 1 ? 'Есть! Сел на переднее пассажирское сиденье.' : 'Переднее пассажирское место занято.', viaRadio);
        return true;
      }

      if (low.includes('сядь на заднее')) {
        const veh = window.VLVehicleManager?.currentVehicle || this.getNearestGovVehicle(execBot.x, execBot.y, 380);
        if (!veh) {
          core.botReply(execBot, 'Рядом нет автомобиля.', viaRadio);
          return true;
        }
        const totalSeats = Array.isArray(veh.seatNames) ? veh.seatNames.length : 4;
        let seated = -1;
        for (let s = 2; s < totalSeats; s++) {
          seated = this.seatBotIntoVehicle(execBot, veh, s);
          if (seated !== -1) break;
        }
        core.botReply(execBot, seated !== -1 ? 'Есть! Сел на заднее сиденье (' + (veh.seatNames?.[seated] || ('место ' + (seated + 1))) + ').' : 'Свободных задних мест в автомобиле нет.', viaRadio);
        return true;
      }

      if (low.includes('выйди из авто') || low.includes('выйди из машин')) {
        const ok = this.removeBotFromVehicle(execBot);
        core.botReply(execBot, ok ? 'Есть! Вышел из автомобиля.' : 'Я не нахожусь в автомобиле.', viaRadio);
        return true;
      }

      // =======================================================================
      // 3. ЕДЕМ X Y (ВОДИТЕЛЬ-БОТ ВЕЗЁТ ИГРОКА НА КООРДИНАТЫ)
      // =======================================================================
      if (/(^|\s)едем\b/.test(low)) {
        const coords = this.parseCoordsXY(rawText);
        if (!coords) {
          core.botReply(execBot, 'Укажите координаты назначения, например: Едем -2313 430.', viaRadio);
          return true;
        }
        const veh = window.VLVehicleManager?.currentVehicle || (execBot.inVehicleUid
          ? (VLVehicleManager.spawnedVehicles || []).find((v) => v.uid === execBot.inVehicleUid)
          : this.getNearestGovVehicle(commander.x, commander.y, 300));

        if (!veh) {
          core.botReply(execBot, 'Нет автомобиля для поездки.', viaRadio);
          return true;
        }
        if (execBot.inVehicleUid !== veh.uid || execBot.inVehicleSeat !== 0) {
          this.seatBotIntoVehicle(execBot, veh, 0);
        }

        this.autopilotTasks = this.autopilotTasks.filter((t) => t.veh !== veh);
        this.autopilotTasks.push({
          veh,
          driver: execBot,
          targetX: coords.x,
          targetY: coords.y,
          mode: 'drive_with_player',
          companions: [],
        });

        core.botReply(execBot, 'Принято! Выдвигаемся на координаты X: ' + coords.x + ', Y: ' + coords.y + '.', viaRadio);
        return true;
      }

      // =======================================================================
      // 4. СПЕЦСИГНАЛЫ (МИГАЛКИ / СИРЕНА) И ОСТАНОВКА ПО 10-35
      // =======================================================================
      if (/(включи|выключи)\s+(мигалк|строб)/.test(low)) {
        const turnOn = low.includes('включи');
        const veh = window.VLVehicleManager?.currentVehicle || this.getNearestGovVehicle(execBot.x, execBot.y, 360);
        if (!veh) {
          core.botReply(execBot, 'Рядом нет служебного автомобиля.', viaRadio);
          return true;
        }
        veh.beaconOn = turnOn;
        veh.strobeOn = turnOn;
        if (window.VLSguAndTraffic) {
          VLSguAndTraffic.syncVehicleSignalFlags(veh);
          VLSguAndTraffic.updatePanelUI();
        }
        core.botReply(execBot, turnOn ? 'Есть! Проблесковые маячки и стробоскобы включены.' : 'Есть! Маячки и стробоскобы выключены.', viaRadio);
        return true;
      }

      if (/(включи|выключи)\s+сирен/.test(low)) {
        const turnOn = low.includes('включи');
        const veh = window.VLVehicleManager?.currentVehicle || this.getNearestGovVehicle(execBot.x, execBot.y, 360);
        if (!veh) {
          core.botReply(execBot, 'Рядом нет служебного автомобиля.', viaRadio);
          return true;
        }
        if (window.VLSguAndTraffic) {
          if (turnOn) {
            const track = VLSguAndTraffic.isAmbulance(veh) ? 'sounds/sgu5.mp3' : 'sounds/sgu3.mp3';
            VLSguAndTraffic.playInstantSgu(track, true);
          } else {
            VLSguAndTraffic.stopAllSguAudio();
          }
          VLSguAndTraffic.syncVehicleSignalFlags(veh);
          VLSguAndTraffic.updatePanelUI();
        }
        core.botReply(execBot, turnOn ? 'Есть! Звуковая сирена включена.' : 'Есть! Звуковая сирена выключена.', viaRadio);
        return true;
      }

      if (low.includes('останови авто')) {
        const platePart = rawText.split(/останови авто/i)[1]?.trim() || '';
        if (!platePart) {
          core.botReply(execBot, 'Укажите госномер автомобиля, например: Останови авто А 777 МР 25.', viaRadio);
          return true;
        }
        const inp = document.getElementById('vl-1035-input');
        if (inp && window.VLSguAndTraffic) {
          inp.value = platePart;
          VLSguAndTraffic.submit1035Order();
          core.botReply(execBot, 'Есть! Передал требование 10-35 автомобилю [' + platePart.toUpperCase() + '].', viaRadio);
        }
        return true;
      }

      if (low.includes('отпусти авто')) {
        if (window.VLSguAndTraffic) {
          VLSguAndTraffic.releaseAllPulledOverCars();
        }
        core.botReply(execBot, 'Есть! Остановленный транспорт отпущен.', viaRadio);
        return true;
      }

      // =======================================================================
      // 5. ОТПРАВЛЯЙСЯ X Y [С НАПАРНИКОМ / С ДВУМЯ НАПАРНИКАМИ]
      // =======================================================================
      if (/(^|\s)отправляйся\b/.test(low)) {
        const coords = this.parseCoordsXY(rawText);
        if (!coords) {
          core.botReply(execBot, 'Укажите координаты выезда, например: Отправляйся -4323 233.', viaRadio);
          return true;
        }

        let veh = this.getNearestGovVehicle(execBot.x, execBot.y, 450);
        if (!veh && window.VLVehicleManager) {
          veh = VLVehicleManager.spawnVehicle({
            modelId: 'lc300',
            x: execBot.x + 80,
            y: Math.max(-135, Math.min(295, execBot.y + 35)),
            dir: 'right',
            color: '#0f172a',
            category: 'government',
            engineOn: true,
            locked: false,
          });
        }

        if (!veh) return true;

        this.seatBotIntoVehicle(execBot, veh, 0);
        veh.beaconOn = true;
        veh.strobeOn = true;
        if (window.VLSguAndTraffic) VLSguAndTraffic.syncVehicleSignalFlags(veh);

        // Ищем 1 или 2 напарников после слова "с "
        const companions = [];
        const withIdx = low.indexOf(' с ');
        if (withIdx !== -1) {
          const partnersText = rawText.slice(withIdx + 3);
          const mentioned = this.findAllMentionedBots(partnersText, execBot).slice(0, 2);
          mentioned.forEach((partnerBot, idx) => {
            this.seatBotIntoVehicle(partnerBot, veh, idx + 1);
            companions.push(partnerBot);
          });
        }

        this.autopilotTasks = this.autopilotTasks.filter((t) => t.veh !== veh);
        this.autopilotTasks.push({
          veh,
          driver: execBot,
          targetX: coords.x,
          targetY: coords.y,
          mode: 'patrol_solo',
          companions,
        });

        const crewNames = companions.map((c) => c._realName || c.name).join(' и ');
        core.botReply(
          execBot,
          'Принято! Выдвигаюсь на координаты X: ' + coords.x + ', Y: ' + coords.y + (crewNames ? (' с напарником: ' + crewNames) : '') + '.',
          viaRadio
        );
        return true;
      }

      // =======================================================================
      // 6. КУРЬЕРСКИЙ ДОКУМЕНТООБОРОТ (ЗАБЕРИ / ПРИНЕСИ / ПЕРЕДАЙ ДОКУМЕНТЫ)
      // =======================================================================
      if (low.includes('документ')) {
        // Сценарий А: "Забери документы у [Имя Фамилия] и передай [Имя Фамилия]"
        if (low.includes('забери') && low.includes('передай')) {
          const parts = rawText.split(/и\s+передай/i);
          const fromPerson = core.findBotByNameInText(parts[0] || '', (window.VLCharacters?.npcs || []).filter((n) => n !== execBot));
          const toPerson = core.findBotByNameInText(parts[1] || '', (window.VLCharacters?.npcs || []).filter((n) => n !== execBot && n !== fromPerson));

          const fromName = fromPerson ? (fromPerson._realName || fromPerson.name) : 'сотрудника';
          const toName = toPerson ? (toPerson._realName || toPerson.name) : cmdFullName;

          execBot.aiHold = true;
          execBot.hasCourierDocs = false;
          core.botMe(execBot, 'подошёл к ' + fromName + ' и забрал документы.');
          if (window.VLChat) VLChat.addMessage('[Событие] Документы в руках у ' + (execBot._realName || execBot.name) + '.', '#38BDF8');

          setTimeout(() => {
            core.botMe(execBot, 'подошёл и передал документы ' + toName + '.');
            if (window.VLChat) VLChat.addMessage('[Событие] Документы переданы получателю (' + toName + ').', '#4ADE80');
          }, 1100);
          return true;
        }

        // Сценарий Б: "Забери документы у [Имя Фамилия]" или просто "Забери документы" (у игрока)
        if (low.includes('забери')) {
          const fromPerson = low.includes(' у ')
            ? core.findBotByNameInText(rawText.split(/\s+у\s+/i)[1] || '', (window.VLCharacters?.npcs || []).filter((n) => n !== execBot))
            : commander;
          const targetName = fromPerson === commander ? cmdFullName : (fromPerson ? (fromPerson._realName || fromPerson.name) : cmdFullName);

          execBot.aiHold = true;
          execBot.hasCourierDocs = true;
          core.botMe(execBot, 'подошёл к ' + targetName + ' и забрал документы.');
          if (window.VLChat) {
            VLChat.addMessage('[Событие] Документы в руках.', '#38BDF8');
          }
          return true;
        }

        // Сценарий В: "Принеси документы" (игроку)
        if (low.includes('принеси')) {
          execBot.aiHold = true;
          execBot.hasCourierDocs = false;
          core.botMe(execBot, 'подошёл и передал документы ' + cmdFullName + '.');
          if (window.VLChat) {
            VLChat.addMessage('[Событие] Документы переданы вам.', '#4ADE80');
          }
          return true;
        }

        // Сценарий Г: "Передай документы [Имя Фамилия]"
        if (low.includes('передай')) {
          const toPerson = core.findBotByNameInText(rawText.split(/передай\s+документ\w*/i)[1] || '', (window.VLCharacters?.npcs || []).filter((n) => n !== execBot));
          const toName = toPerson ? (toPerson._realName || toPerson.name) : cmdFullName;
          execBot.aiHold = true;
          execBot.hasCourierDocs = false;
          core.botMe(execBot, 'подошёл и передал документы ' + toName + '.');
          if (window.VLChat) {
            VLChat.addMessage('[Событие] Документы переданы: ' + toName + '.', '#4ADE80');
          }
          return true;
        }
      }

      return false;
    },
  };

  window.VLGovVehAndDocsController = VLGovVehAndDocsController;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovVehAndDocsController.init());
  } else {
    VLGovVehAndDocsController.init();
  }
})();
