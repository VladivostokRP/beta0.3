(function () {
  'use strict';

  // 1. Исправление команды /skin [ID] [одежда] для игрока (ID 1) и ботов (ID 100+)
  function fixSkinCommand() {
    if (!window.VLCommands || typeof VLCommands.register !== 'function') {
      setTimeout(fixSkinCommand, 80);
      return;
    }

    VLCommands.register('/skin', '[ID] [одежда]', 'Сменить одежду боту или себе по ID (start, mvd, dps, medic, suit)', (args, chat) => {
      const available = window.VLOutfits ? Object.keys(VLOutfits.presets).join(', ') : 'start, mvd, dps, medic, suit';
      if (args.length < 2) {
        return chat.addMessage(`[Система] Использование: /skin [ID] [одежда]. Доступно: ${available}`, '#FBBF24');
      }

      const targetId = Number(args[0]);
      const skinKey = args[1].toLowerCase();
      const p = window.VLCore?.player;
      const playerId = p && Number.isFinite(p.id) ? Number(p.id) : 1;

      if (!window.VLOutfits || !VLOutfits.presets[skinKey]) {
        return chat.addMessage(`[Система] Комплект «${skinKey}» не найден. Доступно: ${available}`, '#EF4444');
      }

      if (p && targetId === playerId) {
        p.id = playerId;
        VLOutfits.applyPresetToPlayer(skinKey);
        if (window.VLInventory && VLInventory.isOpen) VLInventory.render();
        return chat.addMessage(`[Система] Ваша одежда изменена на «${VLOutfits.presets[skinKey].name}» (${skinKey}).`, '#34D399');
      }

      const bot = (window.VLCharacters?.npcs || []).find((n) => Number(n.id) === targetId);
      if (!bot) {
        return chat.addMessage(`[Система] Персонаж с ID ${args[0]} не найден.`, '#EF4444');
      }

      bot.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[skinKey]));
      chat.addMessage(`[Система] Одежда персонажа ${bot._realName || bot.name} [ID ${bot.id}] изменена на «${VLOutfits.presets[skinKey].name}».`, '#34D399');
    });
  }

  // 2. Движок парных социальных анимаций (Рукопожатие, Объятия, Поцелуй)
  const VLSocialAnim = {
    activePairs: [], // { id, type: 'handshake'|'hug'|'kiss', actorA, actorB, phase: 'approach'|'perform', timer: 0, duration: 2.6, hearts: [] }

    getEntityId(ent) {
      if (!ent) return 0;
      if (ent === window.VLCore?.player) return Number.isFinite(ent.id) ? Number(ent.id) : 1;
      return Number(ent.id) || 0;
    },

    getEntityDisplayName(ent) {
      if (!ent) return 'Неизвестный';
      if (ent.isMasked) return `Гражданин [${this.getEntityId(ent)}]`;
      return ent._realShortName || ent._realName || ent.shortName || ent.name || 'Денис Вишневский';
    },

    isEntityBusy(ent) {
      return this.activePairs.some((pair) => pair.actorA === ent || pair.actorB === ent);
    },

    // Запуск парной анимации между actorA (инициатор) и actorB (партнёр)
    startPairAction(type, actorA, actorB) {
      if (!actorA || !actorB || actorA === actorB) return false;

      // Останавливаем предыдущие действия обоих персонажей
      this.activePairs = this.activePairs.filter(
        (pair) => pair.actorA !== actorA && pair.actorB !== actorA && pair.actorA !== actorB && pair.actorB !== actorB
      );

      if (actorA !== window.VLCore?.player) {
        actorA.aiHold = true;
        actorA.aiFollow = false;
        actorA.aiComeToPlayer = false;
      }
      if (actorB !== window.VLCore?.player) {
        actorB.aiHold = true;
        actorB.aiFollow = false;
        actorB.aiComeToPlayer = false;
      }

      const hearts = [];
      if (type === 'kiss' || type === 'hug') {
        for (let i = 0; i < 7; i++) {
          hearts.push({
            ox: (Math.random() - 0.5) * 26,
            oy: -42 - i * 7,
            speed: 18 + Math.random() * 14,
            phase: Math.random() * Math.PI * 2,
            scale: 0.7 + Math.random() * 0.5,
          });
        }
      }

      this.activePairs.push({
        id: 'anim_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        type,
        actorA,
        actorB,
        phase: 'approach',
        timer: 0,
        duration: type === 'handshake' ? 2.4 : 2.8,
        hearts,
      });

      return true;
    },

    update(dt) {
      if (!this.activePairs.length) return;
      const step = Math.min(0.1, dt || 0.016);
      const player = window.VLCore?.player;

      for (let i = this.activePairs.length - 1; i >= 0; i--) {
        const pair = this.activePairs[i];
        const { actorA, actorB, type } = pair;

        // Если игрок сам нажал клавиши ходьбы во время анимации — мягко прерываем
        if ((actorA === player || actorB === player) && window.VLInput) {
          const mv = VLInput.getMoveVector();
          if (mv.active) {
            this.finishPair(i);
            continue;
          }
        }

        const targetDist = type === 'handshake' ? 30 : 21;

        if (pair.phase === 'approach') {
          const dx = (actorB.x || 0) - (actorA.x || 0);
          const dy = (actorB.y || 0) - (actorA.y || 0);
          const dist = Math.hypot(dx, dy);

          // Выравниваем персонажей на одну горизонтальную линию для красивого 2.5D-профиля
          const desiredDy = 0;
          const signX = dx >= 0 ? 1 : -1;
          const targetAx = (actorB.x || 0) - signX * targetDist;
          const targetAy = actorB.y || 0;

          const moveDx = targetAx - (actorA.x || 0);
          const moveDy = targetAy - (actorA.y || 0);
          const remDist = Math.hypot(moveDx, moveDy);

          if (remDist > 3.5 && dist > targetDist - 2) {
            const speed = 105;
            actorA.x += (moveDx / remDist) * speed * step;
            actorA.y += (moveDy / remDist) * speed * step;

            if (actorA !== player) {
              actorA.isMoving = true;
              actorA.walkPhase = (actorA.walkPhase || 0) + step * 9.5;
            } else if (window.VLCharacters) {
              VLCharacters.walkPhase += step * 9.5;
            }

            actorA.dir = Math.abs(moveDx) > Math.abs(moveDy)
              ? (moveDx >= 0 ? 'right' : 'left')
              : (moveDy >= 0 ? 'down' : 'up');

            // Партнёр поворачивается навстречу
            actorB.dir = (actorA.x || 0) < (actorB.x || 0) ? 'left' : 'right';
            if (actorB !== player) actorB.isMoving = false;
          } else {
            // Дошли друг до друга — выравниваем точно напротив и запускаем анимацию
            actorA.x = (actorB.x || 0) - signX * targetDist;
            actorA.y = targetAy;
            actorA.dir = signX >= 0 ? 'right' : 'left';
            actorB.dir = signX >= 0 ? 'left' : 'right';

            if (actorA !== player) actorA.isMoving = false;
            if (actorB !== player) actorB.isMoving = false;

            pair.phase = 'perform';
            pair.timer = 0;
            this.emitChatRpMessage(pair);
          }
        } else {
          pair.timer += step;
          pair.hearts.forEach((h) => {
            h.oy -= h.speed * step;
            h.phase += step * 4;
          });

          if (pair.timer >= pair.duration) {
            this.finishPair(i);
          }
        }
      }
    },

    finishPair(idx) {
      const pair = this.activePairs[idx];
      if (!pair) return;
      const player = window.VLCore?.player;
      if (pair.actorA && pair.actorA !== player) {
        pair.actorA.aiHold = false;
        pair.actorA.aiTimer = 0.6;
      }
      if (pair.actorB && pair.actorB !== player) {
        pair.actorB.aiHold = false;
        pair.actorB.aiTimer = 0.6;
      }
      this.activePairs.splice(idx, 1);
    },

    emitChatRpMessage(pair) {
      if (!window.VLChat) return;
      const nameA = this.getEntityDisplayName(pair.actorA);
      const nameB = this.getEntityDisplayName(pair.actorB);

      if (pair.type === 'handshake') {
        VLChat.addMessage(`* ${nameA} и ${nameB} крепко пожали друг другу руки.`, '#E09EFF');
      } else if (pair.type === 'hug') {
        VLChat.addMessage(`* ${nameA} и ${nameB} тепло обнялись.`, '#FDBA74');
      } else if (pair.type === 'kiss') {
        VLChat.addMessage(`* ${nameA} поцеловал ${nameB}.`, '#F472B6');
      }
    },
    // Отрисовка живых анимированных рук поверх персонажей во время фазы perform
    renderAnimations(frame) {
      if (!frame || !frame.ctx || !this.activePairs.length) return;
      const { ctx, width, camX, camY, anchorScreenY } = frame;

      this.activePairs.forEach((pair) => {
        if (pair.phase !== 'perform') return;

        const { actorA, actorB, type, timer, hearts } = pair;
        const ax = Math.round(width / 2 + ((actorA.x || 0) - camX));
        const ay = Math.round(anchorScreenY + ((actorA.y || 0) - camY));
        const bx = Math.round(width / 2 + ((actorB.x || 0) - camX));
        const by = Math.round(anchorScreenY + ((actorB.y || 0) - camY));

        const midX = (ax + bx) * 0.5;
        const midY = (ay + by) * 0.5;

        const sleeveA = this.getSleeveColor(actorA);
        const sleeveB = this.getSleeveColor(actorB);

        ctx.save();

        if (type === 'handshake') {
          // Настоящее рукопожатие: обе руки протянуты к центру и покачиваются вверх-вниз
          const shakeWave = Math.sin(timer * 9.5) * 3.4;
          const shoulderAY = ay - 31;
          const shoulderBY = by - 31;
          const claspX = midX;
          const claspY = midY - 23 + shakeWave;

          // Рука персонажа A
          ctx.strokeStyle = sleeveA;
          ctx.lineWidth = 4.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ax, shoulderAY);
          ctx.quadraticCurveTo((ax + claspX) * 0.5, shoulderAY + 4, claspX, claspY);
          ctx.stroke();

          // Рука персонажа B
          ctx.strokeStyle = sleeveB;
          ctx.lineWidth = 4.6;
          ctx.beginPath();
          ctx.moveTo(bx, shoulderBY);
          ctx.quadraticCurveTo((bx + claspX) * 0.5, shoulderBY + 4, claspX, claspY);
          ctx.stroke();

          // Соединённые кисти рук в центре
          ctx.fillStyle = '#ecc2a1';
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(claspX - 3.6, claspY - 2.6, 7.2, 5.2, 2.2);
          ctx.fill();
          ctx.stroke();
        } else if (type === 'hug') {
          // Объятия: руки обхватывают спину партнёра с лёгким покачиванием
          const sway = Math.sin(timer * 5.0) * 1.6;
          const shoulderAY = ay - 31;
          const shoulderBY = by - 31;

          // Рука A обхватывает B
          ctx.strokeStyle = sleeveA;
          ctx.lineWidth = 4.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ax, shoulderAY);
          ctx.quadraticCurveTo(midX, shoulderAY - 2 + sway, bx + (bx > ax ? 3 : -3), shoulderBY + 3 + sway);
          ctx.stroke();

          // Кисть A на спине B
          ctx.fillStyle = '#ecc2a1';
          ctx.beginPath();
          ctx.arc(bx + (bx > ax ? 3 : -3), shoulderBY + 3 + sway, 2.2, 0, Math.PI * 2);
          ctx.fill();

          // Рука B обхватывает A
          ctx.strokeStyle = sleeveB;
          ctx.lineWidth = 4.6;
          ctx.beginPath();
          ctx.moveTo(bx, shoulderBY + 2);
          ctx.quadraticCurveTo(midX, shoulderBY + 5 - sway, ax + (ax > bx ? 3 : -3), shoulderAY + 4 - sway);
          ctx.stroke();
        } else if (type === 'kiss') {
          // Поцелуй: лёгкое сближение и взлетающие сердечки
          const pulse = Math.sin(timer * 6) * 1.2;
          ctx.fillStyle = 'rgba(244, 114, 182, 0.25)';
          ctx.beginPath();
          ctx.arc(midX, midY - 44 + pulse, 10, 0, Math.PI * 2);
          ctx.fill();
        }

        // Взлетающие сердечки для объятий и поцелуя
        if (hearts && hearts.length) {
          hearts.forEach((h) => {
            const hx = midX + h.ox + Math.sin(h.phase) * 4;
            const hy = midY + h.oy;
            const alpha = Math.max(0, Math.min(1, 1 - Math.abs(h.oy + 42) / 55));
            if (alpha <= 0.02) return;

            ctx.save();
            ctx.translate(hx, hy);
            ctx.scale(h.scale, h.scale);
            ctx.fillStyle = type === 'kiss'
              ? `rgba(244, 63, 94, ${alpha.toFixed(2)})`
              : `rgba(251, 146, 60, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.moveTo(0, 2);
            ctx.bezierCurveTo(-5, -3, -9, 1, 0, 8);
            ctx.bezierCurveTo(9, 1, 5, -3, 0, 2);
            ctx.fill();
            ctx.restore();
          });
        }

        ctx.restore();
      });
    },

    getSleeveColor(ent) {
      if (!ent) return '#828a94';
      if (ent === window.VLCore?.player && window.VLOutfits) {
        const app = VLOutfits.resolvePlayerAppearance(ent);
        return app?.top?.sleeveColor || app?.top?.color || '#828a94';
      }
      return ent.appearance?.top?.sleeveColor || ent.appearance?.top?.color || '#475569';
    },
  };
  const SOCIAL_NAME_ALIASES = {
    'артем': ['тема', 'темочка', 'артемка'],
    'максим': ['макс', 'максимка'],
    'кирилл': ['киря', 'кирюха'],
    'илья': ['илюха', 'илюша'],
    'роман': ['рома', 'ромка'],
    'егор': ['егорка'],
    'никита': ['никитос', 'никитка'],
    'дмитрий': ['дима', 'димон', 'димка'],
    'александр': ['саша', 'саня', 'санек', 'шурик'],
    'михаил': ['миша', 'мишаня'],
    'андрей': ['андрюша', 'андрюха'],
    'сергей': ['серега', 'сережа'],
    'алексей': ['леша', 'леха', 'алеша'],
    'владислав': ['влад', 'владик'],
    'тимур': ['тима'],
    'руслан': ['рус', 'русик'],
    'станислав': ['стас', 'стасик'],
    'олег': ['олежа'],
    'павел': ['паша', 'пашка'],
    'константин': ['костя', 'костян'],
    'анна': ['аня', 'анюта', 'анечка'],
    'ксения': ['ксюша', 'ксюха', 'ксю'],
    'дарья': ['даша', 'дашуля', 'дашка'],
    'алина': ['алинка', 'аля'],
    'виктория': ['вика', 'викуля'],
    'полина': ['поля', 'полинка'],
    'екатерина': ['катя', 'катюша', 'катюха'],
    'мария': ['маша', 'машуля', 'машка'],
    'софия': ['соня', 'софа', 'софья'],
    'валерия': ['лера', 'лерочка'],
    'анастасия': ['настя', 'настюша', 'настенька'],
    'елизавета': ['лиза', 'лизочка'],
    'кристина': ['крис', 'кристинка'],
    'вероника': ['ника', 'верочка'],
    'ольга': ['оля', 'оленька'],
    'татьяна': ['таня', 'танюша'],
    'юлия': ['юля', 'юленька'],
    'наталья': ['наташа', 'наташенька'],
    'диана': ['дианка'],
    'милана': ['мила'],
    'арина': ['ариша'],
    'ульяна': ['уля'],
  };

  function normStr(s) {
    return String(s || '').toLowerCase().replace(/ё/g, 'е').trim();
  }

  function getEntityTokens(ent) {
    const tokens = new Set();
    const raw = normStr(ent._realName || ent.name || ent.shortName);
    if (!raw) return tokens;
    tokens.add(raw);

    const [first = '', last = ''] = raw.split(/\s+/);
    if (first) {
      tokens.add(first);
      if (first.length >= 4) tokens.add(first.slice(0, -1));
      Object.entries(SOCIAL_NAME_ALIASES).forEach(([base, list]) => {
        if (base === first || list.includes(first)) {
          tokens.add(base);
          list.forEach((a) => {
            tokens.add(a);
            if (a.length >= 4) tokens.add(a.slice(0, -1));
          });
        }
      });
    }
    if (last) {
      tokens.add(last);
      const stem = last.replace(/(ова|ева|ина|ая)$/i, (m) => (m === 'ая' ? 'ий' : m.slice(0, -1)));
      tokens.add(stem);
      if (stem.length >= 4) tokens.add(stem.slice(0, -1));
    }
    return tokens;
  }

  // Поиск бота-исполнителя и цели взаимодействия по тексту фразы
  function resolveSocialActorsFromText(rawPhrase) {
    const npcs = window.VLCharacters?.npcs;
    const player = window.VLCore?.player;
    if (!Array.isArray(npcs) || !npcs.length || !player) return null;

    const clean = normStr(rawPhrase);

    // Определяем тип действия
    let actionType = null;
    if (/\b(поздоровай|поздороваться|пожми руку|рукопожат)/.test(clean)) actionType = 'handshake';
    else if (/\b(обними|обняться|обнять)/.test(clean)) actionType = 'hug';
    else if (/\b(поцелуй|поцеловать|поцеловаться)/.test(clean)) actionType = 'kiss';
    if (!actionType) return null;

    // Разделяем фразу на часть ДО глагола (кто выполняет) и ПОСЛЕ глагола (с кем / кого)
    const verbMatch = clean.match(/\b(поздоровай\S*|пожми\S*|обними\S*|поцелуй\S*)\b/);
    const verbIdx = verbMatch ? verbMatch.index : 0;
    const beforeVerb = clean.slice(0, verbIdx).trim();
    const afterVerb = clean.slice(verbIdx + (verbMatch ? verbMatch[0].length : 0)).trim();

    // 1. Ищем бота-исполнителя (если имя указано перед командой — берём его, иначе ближайшего/выделенного)
    let executor = null;
    if (beforeVerb) {
      const bWords = beforeVerb.split(/[^а-яa-z0-9]+/).filter(Boolean);
      executor = npcs.find((n) => {
        if (n.isMasked) return false;
        const toks = getEntityTokens(n);
        return bWords.some((w) => toks.has(w)) || Array.from(toks).some((t) => t.includes(' ') && beforeVerb.includes(t));
      }) || null;
    }

    if (!executor) {
      if (window.VLRadial?.selectedTarget && npcs.includes(VLRadial.selectedTarget)) {
        executor = VLRadial.selectedTarget;
      } else {
        let bestD = 520;
        npcs.forEach((n) => {
          const d = Math.hypot((n.x || 0) - (player.x || 0), (n.y || 0) - (player.y || 0));
          if (d <= bestD) {
            bestD = d;
            executor = n;
          }
        });
      }
    }
    if (!executor) return null;

    // 2. Ищем второго участника (после глагола: "со мной / меня" ИЛИ по ID / Имени / Фамилии)
    if (/\b(со мной|меня|мне)\b/.test(afterVerb) || !afterVerb) {
      return { actionType, executor, target: player };
    }

    // Проверка на указание ID (например: "поздоровайся с 101" или "обними id 102")
    const idMatch = afterVerb.match(/\b(?:id\s*)?(\d+)\b/);
    if (idMatch) {
      const targetId = Number(idMatch[1]);
      const playerId = Number.isFinite(player.id) ? Number(player.id) : 1;
      if (targetId === playerId) return { actionType, executor, target: player };

      const targetNpc = npcs.find((n) => Number(n.id) === targetId && n !== executor);
      if (targetNpc) return { actionType, executor, target: targetNpc };
    }

    // Проверка по имени, фамилии или уменьшительному прозвищу после глагола
    const aWords = afterVerb.split(/[^а-яa-z0-9]+/).filter(Boolean);
    const targetByName = npcs.find((n) => {
      if (n === executor || n.isMasked) return false;
      const toks = getEntityTokens(n);
      return aWords.some((w) => toks.has(w)) || Array.from(toks).some((t) => t.includes(' ') && afterVerb.includes(t));
    });

    if (targetByName) {
      return { actionType, executor, target: targetByName };
    }

    return null;
  }

  let lastSocialText = '';
  let lastSocialTime = 0;

  function processSocialVoicePhrase(rawText) {
    const clean = normStr(rawText);
    if (!clean) return;
    const now = Date.now();
    if (lastSocialText === clean && now - lastSocialTime < 600) return;
    lastSocialText = clean;
    lastSocialTime = now;

    const res = resolveSocialActorsFromText(rawText);
    if (!res) return;

    const { actionType, executor, target } = res;
    const speaker = executor.isMasked
      ? `Гражданин [${executor.id}]`
      : `${executor._realName || executor.name} [${executor.id}]`;

    if (window.VLChat) {
      VLChat.addMessage(`${speaker} говорит: Хорошо, сейчас!`, '#F8FAFC');
    }
    VLSocialAnim.startPairAction(actionType, executor, target);
  }

  // Переопределяем пункты "Пожать руку", "Обнять", "Поцеловать" в Радиальном меню на живую анимацию
  function hookRadialSocialActions() {
    if (!window.VLRadial || typeof VLRadial.getInteractionMenu !== 'function' || VLRadial.getInteractionMenu._socialHooked) {
      setTimeout(hookRadialSocialActions, 80);
      return;
    }

    const origGetInteraction = VLRadial.getInteractionMenu.bind(VLRadial);
    const wrappedGetInteraction = function (target) {
      const menu = origGetInteraction(target);
      const player = window.VLCore?.player;
      if (!menu || !Array.isArray(menu.items) || !player) return menu;

      menu.items.forEach((item) => {
        if (item.id === 'handshake' || item.id === 'hug' || item.id === 'kiss') {
          item.action = () => {
            VLSocialAnim.startPairAction(item.id, player, target);
            this.clearTargetHighlight();
          };
        }
      });
      return menu;
    };
    wrappedGetInteraction._socialHooked = true;
    VLRadial.getInteractionMenu = wrappedGetInteraction;
  }

  // Перехват реплик игрока в чате для выполнения социальных команд ботами
  function hookChatForSocialCommands() {
    if (!window.VLChat || typeof VLChat.addMessage !== 'function' || VLChat.addMessage._socialHooked) {
      setTimeout(hookChatForSocialCommands, 100);
      return;
    }

    const origAdd = VLChat.addMessage.bind(VLChat);
    const wrappedAdd = function (text, color) {
      const res = origAdd(text, color);
      if (typeof text === 'string' && text.includes('говорит:')) {
        const idx = text.indexOf('говорит:');
        const speaker = text.slice(0, idx);
        const phrase = text.slice(idx + 8).trim();
        if (phrase && !/\[ID\s*1\d\d+\]/i.test(speaker)) {
          setTimeout(() => processSocialVoicePhrase(phrase), 120);
        }
      }
      return res;
    };
    wrappedAdd._socialHooked = true;
    VLChat.addMessage = wrappedAdd;
  }

  window.VLSocialAnim = VLSocialAnim;

  function bootSocialSystem() {
    fixSkinCommand();
    hookRadialSocialActions();
    hookChatForSocialCommands();

    if (window.VLBus && !VLSocialAnim._busBound) {
      VLSocialAnim._busBound = true;
      VLBus.on('render:frame', ({ dt }) => VLSocialAnim.update(dt));
      VLBus.on('world:rendered', (frame) => VLSocialAnim.renderAnimations(frame));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootSocialSystem);
  } else {
    bootSocialSystem();
  }
  window.addEventListener('load', bootSocialSystem);
})();
