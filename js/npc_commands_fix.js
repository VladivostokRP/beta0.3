(function () {
  'use strict';

  const FIRST_NAME_ALIASES = {
    'артем': ['тема', 'темочка', 'артемка'],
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

  function norm(s) {
    return String(s || '').toLowerCase().replace(/ё/g, 'е').trim();
  }

  function getNpcAliases(npc) {
    const set = new Set();
    const full = norm(npc._realName || npc.name);
    if (!full) return set;
    set.add(full);

    const [first = '', last = ''] = full.split(/\s+/);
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
      const stem = last.replace(/(ова|ева|ина|ая)$/i, (m) => (m === 'ая' ? 'ий' : m.slice(0, -1)));
      set.add(stem);
      if (stem.length >= 4) set.add(stem.slice(0, -1));
    }
    return set;
  }

  function findTargetNpc(phrase) {
    const npcs = window.VLCharacters?.npcs;
    if (!Array.isArray(npcs) || !npcs.length) return null;

    const p = window.VLCore?.player || { x: 0, y: 0 };
    const clean = norm(phrase);
    const words = clean.split(/[^а-яa-z0-9]+/).filter(Boolean);

    let byName = null;
    let bestNameDist = 1000;
    npcs.forEach((npc) => {
      if (npc.isMasked) return;
      const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
      if (dist > bestNameDist) return;
      const aliases = getNpcAliases(npc);
      const matched = words.some((w) => aliases.has(w)) || Array.from(aliases).some((a) => a.includes(' ') && clean.includes(a));
      if (matched) {
        byName = npc;
        bestNameDist = dist;
      }
    });
    if (byName) return byName;

    if (window.VLRadial?.selectedTarget && npcs.includes(VLRadial.selectedTarget)) {
      return VLRadial.selectedTarget;
    }

    let nearest = null;
    let bestDist = 500;
    npcs.forEach((npc) => {
      const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
      if (dist <= bestDist) {
        bestDist = dist;
        nearest = npc;
      }
    });
    return nearest;
  }

  function getDir(npc, player, mode) {
    const dx = (player.x || 0) - (npc.x || 0);
    const dy = (player.y || 0) - (npc.y || 0);
    const face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
    if (mode === 'face') return face;
    const opp = { down: 'up', up: 'down', left: 'right', right: 'left' };
    const left = { down: 'right', up: 'left', left: 'down', right: 'up' };
    const right = { down: 'left', up: 'right', left: 'up', right: 'down' };
    if (mode === 'back') return opp[face];
    if (mode === 'left') return left[face];
    if (mode === 'right') return right[face];
    return face;
  }

  function say(npc, text) {
    const speaker = npc.isMasked ? `Гражданин [${npc.id}]` : `${npc._realName || npc.name} [${npc.id}]`;
    const msg = `${speaker} говорит: ${text}`;
    if (window.VLChat && typeof VLChat.addMessage === 'function') {
      VLChat.addMessage(msg, '#F8FAFC');
    }
  }

  let lastPhrase = '';
  let lastTime = 0;

  function executeVoiceCommand(rawPhrase) {
    const clean = norm(rawPhrase);
    if (!clean) return;

    const now = Date.now();
    if (clean === lastPhrase && now - lastTime < 450) return;
    lastPhrase = clean;
    lastTime = now;

    const npc = findTargetNpc(rawPhrase);
    if (!npc) return;

    const p = window.VLCore?.player || { x: 0, y: 0 };

    if (/\b(ко мне|подойди|иди сюда)\b/.test(clean)) {
      npc.aiHold = false;
      npc.aiFollow = false;
      npc.aiComeToPlayer = true;
      say(npc, 'Иду к вам!');
      return;
    }

    if (/\b(за мной|следуй за мной|иди за мной)\b/.test(clean)) {
      npc.aiHold = false;
      npc.aiComeToPlayer = false;
      npc.aiFollow = true;
      say(npc, 'Хорошо, иду за вами.');
      return;
    }

    if (/\b(стой|остановись|постой|замри)\b/.test(clean)) {
      npc.aiHold = true;
      npc.aiFollow = false;
      npc.aiComeToPlayer = false;
      npc.isMoving = false;
      npc.dir = getDir(npc, p, 'face');
      say(npc, 'Стою, слушаю вас.');
      return;
    }

    if (/\b(иди дальше|можешь идти|свободен|свободна|продолжай идти)\b/.test(clean)) {
      npc.aiHold = false;
      npc.aiFollow = false;
      npc.aiComeToPlayer = false;
      npc.aiTimer = 0.2;
      say(npc, 'Хорошо, всего доброго!');
      return;
    }

    if (/\b(повернись|развернись)\b/.test(clean) || /\b(лицом|спиной|влево|вправо)\b/.test(clean)) {
      npc.aiHold = true;
      npc.aiFollow = false;
      npc.isMoving = false;
      if (clean.includes('спин')) {
        npc.dir = getDir(npc, p, 'back');
        say(npc, 'Повернулся спиной.');
      } else if (clean.includes('влево') || clean.includes('налево')) {
        npc.dir = getDir(npc, p, 'left');
        say(npc, 'Повернулся влево.');
      } else if (clean.includes('вправо') || clean.includes('направо')) {
        npc.dir = getDir(npc, p, 'right');
        say(npc, 'Повернулся вправо.');
      } else {
        npc.dir = getDir(npc, p, 'face');
        say(npc, 'Повернулся лицом.');
      }
      return;
    }

    if (/\b(надень|одень)\s+маск/.test(clean)) {
      npc.aiHold = true;
      if (window.VLMaskSystem) VLMaskSystem.setMask(npc, true);
      else { npc.isMasked = true; npc.name = 'Гражданин'; npc.shortName = 'Гражданин'; }
      window.VLChat?.addMessage(`* Гражданин [${npc.id}] надел маску на лицо.`, '#E09EFF');
      return;
    }

    if (/\b(сними|убери)\s+маск/.test(clean)) {
      npc.aiHold = true;
      if (window.VLMaskSystem) VLMaskSystem.setMask(npc, false);
      else { npc.isMasked = false; if (npc._realName) { npc.name = npc._realName; npc.shortName = npc._realName; } }
      window.VLChat?.addMessage(`* ${npc._realName || npc.name} [${npc.id}] снял маску с лица.`, '#E09EFF');
      return;
    }

    if (/\b(покажи|предъяви|дай посмотреть)\b/.test(clean)) {
      npc.aiHold = true;
      npc.aiFollow = false;
      npc.dir = getDir(npc, p, 'face');

      if (clean.includes('паспорт')) {
        say(npc, 'Вот мой паспорт, держите.');
        if (window.VLDocuments) VLDocuments.openFor(npc, 'passport');
        return;
      }
      if (clean.includes('мед') || clean.includes('справк')) {
        say(npc, 'Вот моя медицинская карта.');
        if (window.VLDocuments) VLDocuments.openFor(npc, 'medcard');
        return;
      }
      if (clean.includes('лиценз') || clean.includes('права')) {
        say(npc, 'Вот мои лицензии и водительское удостоверение.');
        if (window.VLDocuments) VLDocuments.openFor(npc, 'licenses');
        return;
      }
      if (clean.includes('трудов')) {
        say(npc, 'Вот моя трудовая книжка.');
        if (window.VLDocuments) VLDocuments.openFor(npc, 'worklog');
        return;
      }
      if (clean.includes('удостоверен') || clean.includes('ксив')) {
        if (!npc.factionId) {
          say(npc, 'У меня нет служебного удостоверения, я обычный гражданин.');
        } else {
          say(npc, 'Вот моё служебное удостоверение.');
          if (window.VLDocuments) VLDocuments.openFor(npc, 'service_id');
        }
        return;
      }
    }

    const money = clean.match(/\bдай\s+денег(?:\s+(\d+))?/);
    if (money) {
      npc.aiHold = true;
      npc.aiFollow = false;
      npc.dir = getDir(npc, p, 'face');
      const sum = Math.max(10, Number(money[1]) || 200);
      if ((npc.cash || 0) < sum || sum > 5000) {
        say(npc, 'Извини, у меня с собой столько наличных нет.');
        return;
      }
      if (Math.random() < 0.25) {
        npc.cash -= sum;
        if (window.VLCore?.player) VLCore.player.cash = (VLCore.player.cash || 0) + sum;
        say(npc, `Ладно, держи ${sum.toLocaleString('ru-RU')} ₽, выручу тебя.`);
        window.VLChat?.addMessage(`[Система] ${npc.isMasked ? 'Гражданин' : npc.name} передал вам ${sum.toLocaleString('ru-RU')} ₽.`, '#34D399');
      } else {
        const no = ['Извини, сам на мели до зарплаты.', 'Не могу, самому деньги нужны.', 'Нет лишних наличных, извини.'];
        say(npc, no[Math.floor(Math.random() * no.length)]);
      }
    }
  }

  // Перехват массива сообщений VLChat (работает даже когда чат рисуется на Canvas!)
  function hookCanvasChatLog() {
    if (!window.VLChat) {
      setTimeout(hookCanvasChatLog, 80);
      return;
    }

    // Оборачиваем ВСЕ методы VLChat, которые принимают строку
    Object.keys(VLChat).forEach((key) => {
      if (typeof VLChat[key] === 'function' && !VLChat[key]._npcWrapped) {
        const orig = VLChat[key].bind(VLChat);
        const wrapped = function (...args) {
          const firstStr = args.find((a) => typeof a === 'string');
          if (firstStr && firstStr.includes('говорит:')) {
            const idx = firstStr.indexOf('говорит:');
            const speaker = firstStr.slice(0, idx);
            const phrase = firstStr.slice(idx + 8).trim();
            if (phrase && !/\[ID\s*1\d\d+\]/i.test(speaker)) {
              setTimeout(() => executeVoiceCommand(phrase), 120);
            }
          }
          return orig(...args);
        };
        wrapped._npcWrapped = true;
        VLChat[key] = wrapped;
      }
    });

    // Наблюдаем за массивом сообщений внутри VLChat (если сообщения пушатся напрямую в массив)
    setInterval(() => {
      const arrays = Object.values(VLChat).filter((v) => Array.isArray(v) && v.length > 0);
      arrays.forEach((arr) => {
        const lastItem = arr[arr.length - 1];
        const text = typeof lastItem === 'string' ? lastItem : (lastItem?.text || lastItem?.msg || lastItem?.message || '');
        if (!text || text === arr._lastCheckedText) return;
        arr._lastCheckedText = text;

        const idx = text.indexOf('говорит:');
        if (idx !== -1) {
          const speaker = text.slice(0, idx);
          const phrase = text.slice(idx + 8).trim();
          if (phrase && !/\[ID\s*1\d\d+\]/i.test(speaker)) {
            executeVoiceCommand(phrase);
          }
        }
      });
    }, 100);
  }

  // Дополнительно перехватываем ввод с клавиатуры (Enter) на фазе захвата window
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const el = document.activeElement;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) {
        const val = (el.value || '').trim();
        if (val && !val.startsWith('/')) {
          setTimeout(() => executeVoiceCommand(val), 100);
        }
      }
    }
  }, true);

  hookCanvasChatLog();
  window.VLNpcCommandsFix = { executeVoiceCommand };
})();
