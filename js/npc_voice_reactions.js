(function () {
  'use strict';

  // Исправленная команда /give [ID персонажа] [название предмета]
  // Например: /give 1 Шоколад (себе) или /give 100 Шоколад (боту ID 100)
  function registerSmartGiveCommand() {
    if (!window.VLCommands || typeof VLCommands.register !== 'function') {
      setTimeout(registerSmartGiveCommand, 80);
      return;
    }

    VLCommands.register('/give', '[ID игрока/бота] [название предмета]', 'Выдать предмет себе (ID 1) или боту (ID 100+)', (args, chat) => {
      if (args.length < 2) {
        return chat.addMessage('[Система] Использование: /give [ID персонажа (1 - себе, 100+ - боту)] [название предмета]', '#FBBF24');
      }

      const targetId = Number(args[0]);
      const itemName = args.slice(1).join(' ').trim();
      if (!Number.isFinite(targetId) || !itemName) {
        return chat.addMessage('[Система] Укажите корректный ID персонажа и название предмета.', '#EF4444');
      }

      const p = window.VLCore?.player;
      const playerId = p && Number.isFinite(p.id) ? Number(p.id) : 1;

      if (targetId === playerId) {
        const newItem = {
          id: Math.floor(100 + Math.random() * 899),
          name: itemName,
          category: 'misc',
          count: 1,
        };
        if (window.VLInventory && typeof VLInventory.addItem === 'function') {
          VLInventory.addItem(newItem);
        } else if (p) {
          p.inventory.push(newItem);
        }
        return chat.addMessage(`[Система] Вам выдан предмет: «${itemName}».`, '#58D68D');
      }

      const bot = (window.VLCharacters?.npcs || []).find((n) => Number(n.id) === targetId);
      if (!bot) {
        return chat.addMessage(`[Система] Персонаж с ID ${targetId} не найден.`, '#EF4444');
      }

      if (!Array.isArray(bot.inventory)) bot.inventory = [];
      const existing = bot.inventory.find((it) => it && it.name.toLowerCase() === itemName.toLowerCase());
      if (existing) {
        existing.count = (Number(existing.count) || 1) + 1;
      } else {
        bot.inventory.push({
          id: Math.floor(100 + Math.random() * 899),
          name: itemName,
          category: 'misc',
          count: 1,
        });
      }

      chat.addMessage(`[Система] Персонажу ${bot._realName || bot.name} [ID ${bot.id}] выдан предмет: «${itemName}».`, '#58D68D');
    });
  }

  const FIRST_NAME_ALIASES = {
    'артем': ['тема', 'темочка', 'артемка', 'артемий'],
    'максим': ['макс', 'максимка', 'максимушка'],
    'кирилл': ['киря', 'кирюха', 'кирюша'],
    'илья': ['илюха', 'илюша', 'ильич'],
    'роман': ['рома', 'ромка', 'романчик'],
    'егор': ['егорка', 'егорушка'],
    'никита': ['никитос', 'никитка', 'ник'],
    'дмитрий': ['дима', 'димон', 'димка', 'димасик'],
    'александр': ['саша', 'саня', 'санек', 'шурик', 'алекс'],
    'михаил': ['миша', 'мишаня', 'мишка'],
    'андрей': ['андрюша', 'андрюха', 'андрейка'],
    'сергей': ['серега', 'сережа'],
    'алексей': ['леша', 'леха', 'алеша'],
    'владислав': ['влад', 'владик', 'владос'],
    'тимур': ['тима', 'тимурчик'],
    'руслан': ['рус', 'русик'],
    'станислав': ['стас', 'стасик'],
    'олег': ['олежа', 'олегыч'],
    'павел': ['паша', 'пашка', 'павлик'],
    'константин': ['костя', 'костян', 'костик'],
    'глеб': ['глебка', 'глебушка'],
    'матвей': ['матвейка', 'мотя'],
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
    'ковалев': ['коваль'],
    'волков': ['волк', 'волчара'],
    'морозов': ['мороз'],
    'лебедев': ['лебедь'],
    'новиков': ['новик'],
    'зайцев': ['заяц', 'зайка'],
    'воробьев': ['воробей'],
    'голубев': ['голубь'],
    'медведев': ['медведь'],
    'белов': ['белый'],
    'комаров': ['комар'],
    'тарасов': ['тарас'],
    'беляев': ['беляй'],
    'богданов': ['богдан'],
    'виноградов': ['виноград'],
    'федоров': ['федя'],
  };

  function norm(str) {
    return String(str || '').toLowerCase().replace(/ё/g, 'е').trim();
  }

  function buildAliases(npc) {
    const set = new Set();
    const rawName = norm(npc._realName || npc.name);
    if (!rawName) return set;
    set.add(rawName);

    const parts = rawName.split(/\s+/);
    const first = parts[0] || '';
    const last = parts[1] || '';

    if (first) {
      set.add(first);
      if (first.length >= 4) set.add(first.slice(0, -1));
      Object.entries(FIRST_NAME_ALIASES).forEach(([base, list]) => {
        if (base === first || list.includes(first)) {
          set.add(base);
          list.forEach((a) => {
            set.add(a);
            if (a.length >= 4) set.add(a.slice(0, -1));
          });
        }
      });
    }

    if (last) {
      set.add(last);
      const maleStem = last.replace(/(ова|ева|ина|ая)$/i, (m) => (m === 'ая' ? 'ий' : m.slice(0, -1)));
      set.add(maleStem);
      if (maleStem.length >= 4) set.add(maleStem.slice(0, -1));
      const nicks = SURNAME_NICKNAMES[maleStem] || SURNAME_NICKNAMES[last] || [];
      nicks.forEach((n) => set.add(n));
    }

    return set;
  }

  function findTargetBot(phrase) {
    const npcs = window.VLCharacters?.npcs;
    if (!Array.isArray(npcs) || npcs.length === 0) return null;

    const p = window.VLCore?.player || { x: 0, y: 0 };
    const clean = norm(phrase);
    const words = clean.split(/[^а-яa-z0-9]+/).filter(Boolean);

    let namedBot = null;
    let bestNamedDist = 1200;

    for (let i = 0; i < npcs.length; i++) {
      const npc = npcs[i];
      if (npc.isMasked) continue;
      const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
      if (dist > bestNamedDist) continue;

      const aliases = buildAliases(npc);
      const matched = words.some((w) => aliases.has(w)) || Array.from(aliases).some((a) => a.includes(' ') && clean.includes(a));
      if (matched) {
        namedBot = npc;
        bestNamedDist = dist;
      }
    }
    if (namedBot) return namedBot;

    if (window.VLRadial && VLRadial.selectedTarget && npcs.includes(VLRadial.selectedTarget)) {
      return VLRadial.selectedTarget;
    }

    let nearestBot = null;
    let minDist = 600;
    for (let i = 0; i < npcs.length; i++) {
      const npc = npcs[i];
      const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
      if (dist <= minDist) {
        minDist = dist;
        nearestBot = npc;
      }
    }
    return nearestBot;
  }

  function getTurnDirection(npc, player, mode) {
    const dx = (player.x || 0) - (npc.x || 0);
    const dy = (player.y || 0) - (npc.y || 0);
    const face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
    if (mode === 'face') return face;

    const opposite = { down: 'up', up: 'down', left: 'right', right: 'left' };
    const leftSide = { down: 'right', up: 'left', left: 'down', right: 'up' };
    const rightSide = { down: 'left', up: 'right', left: 'up', right: 'down' };

    if (mode === 'back') return opposite[face];
    if (mode === 'left') return leftSide[face];
    if (mode === 'right') return rightSide[face];
    return face;
  }

  function botSpeak(npc, replyText) {
    if (!window.VLChat || typeof VLChat.addMessage !== 'function') return;
    const displayName = npc.isMasked ? 'Гражданин [' + npc.id + ']' : (npc._realName || npc.name) + ' [' + npc.id + ']';
    VLChat.addMessage(displayName + ' говорит: ' + replyText, '#F8FAFC');
  }
  const VLNpcVoiceReactions = {
    lastPhrase: '',
    lastStamp: 0,

    handle(rawPhrase) {
      const clean = norm(rawPhrase);
      if (!clean) return;

      const now = Date.now();
      if (this.lastPhrase === clean && now - this.lastStamp < 600) return;
      this.lastPhrase = clean;
      this.lastStamp = now;

      const npc = findTargetBot(rawPhrase);
      if (!npc) return;

      const p = window.VLCore?.player || { x: 0, y: 0 };

      const isAskItems = /(что у тебя есть|покажи товар|что продаешь|что есть с собой)/.test(clean);
      const isBuyFromNpc = /(^|\s)(продай|куплю|отдай)(\s|$|[!?.,])/.test(clean);
      const isSellToNpc = /(^|\s)(купи|возьми|продам)(\s|$|[!?.,])/.test(clean);
      const isBarter = /(давай обмен|го обмен|обменяемся|предлагаю обмен|торг)/.test(clean);

      if (isAskItems || isBuyFromNpc || isSellToNpc || isBarter) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.dir = getTurnDirection(npc, p, 'face');

        const npcItems = Array.isArray(npc.inventory) ? npc.inventory : [];
        const itemsListStr = npcItems.length
          ? npcItems.map((it) => it.name + (it.count > 1 ? ' (' + it.count + ' шт.)' : '')).join(', ')
          : 'ничего нет';

        if (isAskItems) {
          botSpeak(npc, 'У меня с собой: ' + itemsListStr + '. Наличных: ' + (npc.cash || 0).toLocaleString('ru-RU') + ' ₽.');
          return;
        }

        const priceMatch = clean.match(/(\d+)/);
        const agreedPrice = priceMatch ? Math.max(50, Number(priceMatch[1])) : 500;

        if (isBuyFromNpc) {
          if (!npcItems.length) {
            botSpeak(npc, 'Извини, у меня сейчас вообще ничего нет на продажу.');
            return;
          }

          const cleanCompact = clean.replace(/-/g, '');
          const words = cleanCompact.split(/[^а-яa-z0-9]+/).filter((w) => w.length >= 3);

          const matchedItem = npcItems.find((it) => {
            const itemCompact = norm(it.name).replace(/-/g, '');
            return words.some((w) => {
              const stem = w.slice(0, Math.max(3, w.length - 1));
              return itemCompact.includes(stem);
            });
          });

          if (!matchedItem) {
            botSpeak(npc, 'Такого у меня нет. Могу продать: ' + itemsListStr + '.');
            return;
          }

          botSpeak(npc, 'Хорошо, продам тебе «' + matchedItem.name + '» за ' + agreedPrice.toLocaleString('ru-RU') + ' ₽. Открываю обмен!');
          setTimeout(() => {
            if (window.VLTrade) {
              VLTrade.openWith(npc, {
                deal: {
                  type: 'buy_from_npc',
                  itemName: matchedItem.name,
                  price: agreedPrice,
                  npcItem: Object.assign({}, matchedItem, { count: 1 }),
                },
              });
            }
          }, 420);
          return;
        }

        if (isSellToNpc) {
          if ((npc.cash || 0) < agreedPrice) {
            botSpeak(npc, 'У меня с собой только ' + (npc.cash || 0).toLocaleString('ru-RU') + ' ₽, не хватит.');
            return;
          }

          const mySlots = window.VLInventory
            ? VLInventory.slots.filter(Boolean)
            : (Array.isArray(p.inventory) ? p.inventory : []);

          const cleanCompact = clean.replace(/-/g, '');
          const words = cleanCompact.split(/[^а-яa-z0-9]+/).filter((w) => w.length >= 3);

          const myMatched = mySlots.find((it) => {
            const itemCompact = norm(it.name).replace(/-/g, '');
            return words.some((w) => {
              const stem = w.slice(0, Math.max(3, w.length - 1));
              return itemCompact.includes(stem);
            });
          });

          if (!myMatched) {
            botSpeak(npc, 'У тебя в рюкзаке такого предмета нет. Выдай через /give или предложи то, что есть с собой.');
            return;
          }

          botSpeak(npc, 'Договорились, куплю «' + myMatched.name + '» за ' + agreedPrice.toLocaleString('ru-RU') + ' ₽. Выставляй в обмен!');
          setTimeout(() => {
            if (window.VLTrade) {
              VLTrade.openWith(npc, {
                deal: {
                  type: 'sell_to_npc',
                  itemName: myMatched.name,
                  price: agreedPrice,
                },
              });
            }
          }, 420);
          return;
        }

        botSpeak(npc, 'Давай посмотрим! У меня есть: ' + itemsListStr + '. Открываю меню обмена.');
        setTimeout(() => {
          if (window.VLTrade) VLTrade.openWith(npc, { deal: { type: 'barter' } });
        }, 400);
        return;
      }

      if (/(^|\s)(ко мне|подойди|иди сюда)(\s|$|[!?.,])/.test(clean)) {
        npc.aiHold = false;
        npc.aiFollow = false;
        npc.aiComeToPlayer = true;
        botSpeak(npc, 'Иду к вам!');
        return;
      }

      if (/(^|\s)(за мной|следуй за мной|иди за мной)(\s|$|[!?.,])/.test(clean)) {
        npc.aiHold = false;
        npc.aiComeToPlayer = false;
        npc.aiFollow = true;
        botSpeak(npc, 'Хорошо, иду за вами.');
        return;
      }

      if (/(^|\s)(стой|остановись|постой|замри)(\s|$|[!?.,])/.test(clean)) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.aiComeToPlayer = false;
        npc.isMoving = false;
        npc.dir = getTurnDirection(npc, p, 'face');
        botSpeak(npc, 'Стою, слушаю вас.');
        return;
      }

      if (/(^|\s)(иди дальше|можешь идти|свободен|свободна|продолжай идти)(\s|$|[!?.,])/.test(clean)) {
        npc.aiHold = false;
        npc.aiFollow = false;
        npc.aiComeToPlayer = false;
        npc.aiTimer = 0.2;
        botSpeak(npc, 'Хорошо, всего доброго!');
        return;
      }

      if (/(^|\s)(повернись|развернись)(\s|$|[!?.,])/.test(clean) || /(^|\s)(лицом|спиной|влево|вправо)(\s|$|[!?.,])/.test(clean)) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.isMoving = false;

        if (clean.includes('спин')) {
          npc.dir = getTurnDirection(npc, p, 'back');
          botSpeak(npc, 'Повернулся спиной.');
        } else if (clean.includes('влево') || clean.includes('налево')) {
          npc.dir = getTurnDirection(npc, p, 'left');
          botSpeak(npc, 'Повернулся влево.');
        } else if (clean.includes('вправо') || clean.includes('направо')) {
          npc.dir = getTurnDirection(npc, p, 'right');
          botSpeak(npc, 'Повернулся вправо.');
        } else {
          npc.dir = getTurnDirection(npc, p, 'face');
          botSpeak(npc, 'Повернулся лицом.');
        }
        return;
      }

      if (/(^|\s)(надень|одень)\s+маск/.test(clean)) {
        npc.aiHold = true;
        if (window.VLMaskSystem) VLMaskSystem.setMask(npc, true);
        else {
          npc.isMasked = true;
          npc.name = 'Гражданин';
          npc.shortName = 'Гражданин';
        }
        VLChat.addMessage('* Гражданин [' + npc.id + '] надел маску на лицо.', '#E09EFF');
        return;
      }

      if (/(^|\s)(сними|убери)\s+маск/.test(clean)) {
        npc.aiHold = true;
        if (window.VLMaskSystem) VLMaskSystem.setMask(npc, false);
        else {
          npc.isMasked = false;
          if (npc._realName) {
            npc.name = npc._realName;
            npc.shortName = npc._realName;
          }
        }
        VLChat.addMessage('* ' + (npc._realName || npc.name) + ' [' + npc.id + '] снял маску с лица.', '#E09EFF');
        return;
      }

      if (/(паспорт|мед|справк|лиценз|права|трудов|удостоверен|ксив)/.test(clean) && /(дай|покажи|предъяви|смотреть|глянуть|провер)/.test(clean)) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.dir = getTurnDirection(npc, p, 'face');

        if (clean.includes('паспорт')) {
          botSpeak(npc, 'Вот мой паспорт, держите.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'passport');
          return;
        }
        if (clean.includes('мед') || clean.includes('справк')) {
          botSpeak(npc, 'Вот моя медицинская карта.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'medcard');
          return;
        }
        if (clean.includes('лиценз') || clean.includes('права')) {
          botSpeak(npc, 'Вот мои лицензии и водительское удостоверение.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'licenses');
          return;
        }
        if (clean.includes('трудов')) {
          botSpeak(npc, 'Вот моя трудовая книжка.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'worklog');
          return;
        }
        if (clean.includes('удостоверен') || clean.includes('ксив')) {
          if (!npc.factionId) {
            botSpeak(npc, 'У меня нет служебного удостоверения, я обычный гражданин.');
          } else {
            botSpeak(npc, 'Вот моё служебное удостоверение.');
            if (window.VLDocuments) VLDocuments.openFor(npc, 'service_id');
          }
          return;
        }
      }

      const moneyMatch = clean.match(/(^|\s)дай\s+денег(?:\s+(\d+))?/);
      if (moneyMatch) {
        npc.aiHold = true;
        npc.aiFollow = false;
        npc.dir = getTurnDirection(npc, p, 'face');
        const reqSum = Math.max(10, Number(moneyMatch[2]) || 200);

        if ((npc.cash || 0) < reqSum || reqSum > 5000) {
          botSpeak(npc, 'Извини, у меня с собой столько наличных нет.');
          return;
        }

        if (Math.random() < 0.25) {
          npc.cash -= reqSum;
          if (window.VLCore?.player) VLCore.player.cash = (VLCore.player.cash || 0) + reqSum;
          botSpeak(npc, 'Ладно, держи ' + reqSum.toLocaleString('ru-RU') + ' ₽, выручу тебя.');
          VLChat.addMessage('[Система] ' + (npc.isMasked ? 'Гражданин' : npc.name) + ' передал вам ' + reqSum.toLocaleString('ru-RU') + ' ₽.', '#34D399');
        } else {
          const refusals = ['Извини, сам на мели до зарплаты.', 'Не могу, самому деньги нужны.', 'Нет лишних наличных, извини.'];
          botSpeak(npc, refusals[Math.floor(Math.random() * refusals.length)]);
        }
      }
    },
  };

  function bindAllHooks() {
    if (window.VLChat && typeof VLChat.addMessage === 'function' && !VLChat.addMessage._voiceHooked) {
      const origAdd = VLChat.addMessage.bind(VLChat);
      const wrappedAdd = function (text, color) {
        const res = origAdd(text, color);
        if (typeof text === 'string' && text.includes('говорит:')) {
          const idx = text.indexOf('говорит:');
          const speaker = text.slice(0, idx);
          const phrase = text.slice(idx + 8).trim();
          if (phrase && !/\[ID\s*1\d\d+\]/i.test(speaker)) {
            setTimeout(() => VLNpcVoiceReactions.handle(phrase), 120);
          }
        }
        return res;
      };
      wrappedAdd._voiceHooked = true;
      VLChat.addMessage = wrappedAdd;
    }

    const chatLog = document.getElementById('vl-chat-log');
    if (chatLog && !chatLog._voiceObs) {
      chatLog._voiceObs = true;
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mut) => {
          mut.addedNodes.forEach((node) => {
            const fullText = (node.textContent || '').trim();
            const idx = fullText.indexOf('говорит:');
            if (idx === -1) return;
            const speaker = fullText.slice(0, idx);
            const phrase = fullText.slice(idx + 8).trim();
            if (phrase && !/\[ID\s*1\d\d+\]/i.test(speaker)) {
              setTimeout(() => VLNpcVoiceReactions.handle(phrase), 120);
            }
          });
        });
      });
      observer.observe(chatLog, { childList: true });
    }
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter') {
      const inp = document.getElementById('vl-chat-input');
      if (inp && document.activeElement === inp) {
        const val = (inp.value || '').trim();
        const ch = window.VLChat?.activeChannel || 'rp';
        if (val && !val.startsWith('/') && ch === 'rp') {
          setTimeout(() => VLNpcVoiceReactions.handle(val), 120);
        }
      }
    }
  }, true);

  registerSmartGiveCommand();
  setInterval(bindAllHooks, 300);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindAllHooks);
  } else {
    bindAllHooks();
  }

  window.VLNpcVoiceReactions = VLNpcVoiceReactions;
})();
