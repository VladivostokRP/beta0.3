(function () {
  'use strict';

  // Словарь уменьшительно-ласкательных и разговорных форм для всех имён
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

    // Женские имена и уменьшительные формы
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

  // Производные от фамилий (Соколов -> сокол, Ковалёв -> коваль, Волков -> волк и т.д.)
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
    'медведьев': ['медведь'],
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

  // Строит все возможные варианты обращения к конкретному персонажу
  function buildEntityCallAliases(npc) {
    const aliases = new Set();
    const full = normalizeText(npc.name);
    if (!full) return aliases;

    aliases.add(full);
    const parts = full.split(/\s+/);
    const first = parts[0] || '';
    const last = parts[1] || '';

    if (first) {
      aliases.add(first);
      if (first.length >= 4) aliases.add(first.slice(0, -1)); // падежи: Андрей -> Андрею/Андрея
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
      // Убираем мужские и женские окончания фамилии для получения корня (Соколов/Соколова -> соколов)
      const baseMale = last.replace(/(ова|ева|ина|ая)$/i, (m) => (m === 'ая' ? 'ий' : m.slice(0, -1)));
      aliases.add(baseMale);
      if (baseMale.length >= 4) {
        aliases.add(baseMale.slice(0, -1)); // Ковалёв -> ковал
      }

      const nicks = SURNAME_NICKNAMES[baseMale] || SURNAME_NICKNAMES[last] || [];
      nicks.forEach((n) => aliases.add(normalizeText(n)));
    }

    return aliases;
  }
  const VLMaskSystem = {
    init() {
      this.patchChatMaskOutput();
      this.patchCharacterVisualsAndNameplates();
      this.registerMaskCommands();
    },

    setMask(entity, state) {
      if (!entity) return;
      entity.isMasked = Boolean(state);
    },

    // В РП-чате при активной маске вместо Имени и Фамилии пишется «Гражданин [ID]: Текст»
    patchChatMaskOutput() {
      if (!window.VLChat) {
        setTimeout(() => this.patchChatMaskOutput(), 80);
        return;
      }

      const origAdd = VLChat.addMessage.bind(VLChat);
      VLChat.addMessage = function (text, color) {
        const p = window.VLCore?.player;
        if (p && p.isMasked && typeof text === 'string') {
          const fullName = p.shortName || p.name || 'Денис Вишневский';
          const escaped = fullName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          // Не подменяем в рации/департаменте, только в обычном РП-чате
          if (!text.startsWith('[R]') && !text.startsWith('[D]') && !text.startsWith('[Система]')) {
            const reWithId = new RegExp(`${escaped}\\s*\\[(\\d+)\\]`, 'g');
            text = text.replace(reWithId, `Гражданин [$1]`);
            const rePlain = new RegExp(`^${escaped}:`, 'g');
            text = text.replace(rePlain, `Гражданин [${p.id || 1}]:`);
          }
        }
        return origAdd(text, color);
      };
    },

    // Отрисовка плашек над головами всех NPC + скрытие имени при маске у игрока и NPC
    patchCharacterVisualsAndNameplates() {
      // 1. Перехватываем resolvePlayerAppearance, чтобы маска отображалась на персонаже
      if (window.VLOutfits && typeof VLOutfits.resolvePlayerAppearance === 'function') {
        const origResolve = VLOutfits.resolvePlayerAppearance.bind(VLOutfits);
        VLOutfits.resolvePlayerAppearance = function (player) {
          const app = origResolve(player);
          if (player && player.isMasked) {
            return {
              ...app,
              head: { type: 'beanie', color: '#090d16', trimColor: '#1e293b' },
            };
          }
          return app;
        };
      }

      // 2. Если игрок в маске — над его головой пишется просто «Гражданин»
      if (window.VLBus) {
        VLBus.on('world:updated', () => {
          const p = window.VLCore?.player;
          if (!p) return;
          if (!p._realShortName) p._realShortName = p.shortName || 'Денис Вишневский';
          if (p.isMasked) {
            p.shortName = 'Гражданин';
          } else if (p.shortName === 'Гражданин') {
            p.shortName = p._realShortName;
          }
        });

        // 3. Отрисовка плашек над головами всех NPC (как на твоём скриншоте: Имя + ID + Статус + 100 HP)
        VLBus.on('world:rendered', (frame) => {
          if (!frame || !frame.ctx || !window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return;
          const { ctx, width, camX, camY, anchorScreenY } = frame;

          VLCharacters.npcs.forEach((npc) => {
            const sx = Math.round(width / 2 + ((npc.x || 0) - camX));
            const sy = Math.round(anchorScreenY + ((npc.y || 0) - camY));
            const topY = sy - 64;

            const displayName = npc.isMasked ? 'Гражданин' : (npc.name || 'Гражданин');
            const badgeText = npc.badge || 'Гражданин';
            const badgeBg = npc.badgeColor || '#475569';
            const hpVal = Math.max(0, Math.min(100, Math.round(npc.health ?? 100)));

            ctx.save();
            // Верхняя строка: Имя Фамилия (или просто Гражданин, если надета маска)
            ctx.font = '800 12px Montserrat, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
            ctx.fillText(displayName, sx + 1, topY + 1);
            ctx.fillStyle = '#f8fafc';
            ctx.fillText(displayName, sx, topY);

            // Нижний ряд капсул: [ID 100] [Гражданин] [100]
            const rowY = topY + 5;
            ctx.font = '800 9px Montserrat, sans-serif';
            const idStr = `ID ${npc.id}`;
            const hpStr = String(hpVal);

            const idW = Math.max(34, ctx.measureText(idStr).width + 10);
            const badgeW = Math.max(58, ctx.measureText(badgeText).width + 14);
            const hpW = 28;
            const totalW = idW + 4 + badgeW + 4 + hpW;
            let curX = Math.round(sx - totalW / 2);

            // Капсула ID
            ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
            ctx.beginPath();
            ctx.roundRect(curX, rowY, idW, 14, 7);
            ctx.fill();
            ctx.fillStyle = '#cbd5e1';
            ctx.fillText(idStr, curX + idW / 2, rowY + 10);
            curX += idW + 4;

            // Капсула Статуса / Фракции
            ctx.fillStyle = badgeBg;
            ctx.beginPath();
            ctx.roundRect(curX, rowY, badgeW, 14, 7);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillText(badgeText, curX + badgeW / 2, rowY + 10);
            curX += badgeW + 4;

            // Зелёная капсула здоровья (100)
            ctx.fillStyle = hpVal > 30 ? '#15803d' : '#b91c1c';
            ctx.beginPath();
            ctx.roundRect(curX, rowY, hpW, 14, 7);
            ctx.fill();
            ctx.fillStyle = '#dcfce7';
            ctx.fillText(hpStr, curX + hpW / 2, rowY + 10);

            ctx.restore();
          });
        });
      }
    },

    registerMaskCommands() {
      if (!window.VLCommands) {
        setTimeout(() => this.registerMaskCommands(), 80);
        return;
      }

      VLCommands.register('/mask', '', 'Надеть маску (скрыть имя в РП-чате и над головой)', (args, chat) => {
        const p = window.VLCore?.player;
        if (!p) return;
        this.setMask(p, true);
        chat.addMessage('* Вы надели чёрную маску на лицо.', '#E09EFF');
      });

      VLCommands.register('/unmask', '', 'Снять маску', (args, chat) => {
        const p = window.VLCore?.player;
        if (!p) return;
        this.setMask(p, false);
        chat.addMessage('* Вы сняли маску с лица.', '#E09EFF');
      });
    },
  };
  const VLNpcVoiceController = {
    init() {
      this.hookNpcHoldBehavior();
      this.hookChatPhrases();
      this.registerSkinCommand();
    },

    // Если бот остановлен командой «Стой» или «Повернись», удерживаем его на месте
    hookNpcHoldBehavior() {
      if (!window.VLNpcManager || typeof VLNpcManager.updateNpcs !== 'function') {
        setTimeout(() => this.hookNpcHoldBehavior(), 100);
        return;
      }

      const origUpdate = VLNpcManager.updateNpcs.bind(VLNpcManager);
      VLNpcManager.updateNpcs = function (dt) {
        if (window.VLCharacters && Array.isArray(VLCharacters.npcs)) {
          VLCharacters.npcs.forEach((npc) => {
            if (npc.aiHold) {
              npc.isMoving = false;
              npc.aiTimer = 999;
            }
          });
        }
        return origUpdate(dt);
      };
    },

    // Поиск конкретного NPC по имени/фамилии/прозвищу или ближайшего в радиусе слышимости
    findAddressedNpc(text) {
      if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs) || !VLCharacters.npcs.length) {
        return null;
      }
      const p = window.VLCore?.player || { x: 0, y: 0 };
      const norm = normalizeText(text);
      const words = norm.split(/[^а-яa-z0-9]+/).filter(Boolean);

      // 1. Сначала ищем точное обращение по имени, фамилии, уменьшительному имени или прозвищу в радиусе 260 px
      let namedMatch = null;
      let namedBestDist = 260;

      VLCharacters.npcs.forEach((npc) => {
        const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
        if (dist > namedBestDist) return;

        // Если на боте надета маска — по имени его узнать нельзя!
        if (npc.isMasked) return;

        const aliases = buildEntityCallAliases(npc);
        const hit = words.some((w) => aliases.has(w)) || Array.from(aliases).some((al) => al.includes(' ') && norm.includes(al));
        if (hit) {
          namedMatch = npc;
          namedBestDist = dist;
        }
      });

      if (namedMatch) return namedMatch;

      // 2. Если имя не называли — берём выделенного через К или ближайшего NPC в радиусе 145 px
      if (window.VLRadial && VLRadial.selectedTarget) {
        const dSel = Math.hypot((VLRadial.selectedTarget.x || 0) - (p.x || 0), (VLRadial.selectedTarget.y || 0) - (p.y || 0));
        if (dSel <= 220) return VLRadial.selectedTarget;
      }

      let nearest = null;
      let minDist = 145;
      VLCharacters.npcs.forEach((npc) => {
        const dist = Math.hypot((npc.x || 0) - (p.x || 0), (npc.y || 0) - (p.y || 0));
        if (dist <= minDist) {
          minDist = dist;
          nearest = npc;
        }
      });

      return nearest;
    },

    // Вычисление направления взгляда NPC относительно игрока
    computeRelativeDir(npc, player, mode) {
      const dx = (player.x || 0) - (npc.x || 0);
      const dy = (player.y || 0) - (npc.y || 0);

      // Базовое направление «лицом к игроку»
      let faceDir = 'down';
      if (Math.abs(dx) > Math.abs(dy)) {
        faceDir = dx < 0 ? 'left' : 'right';
      } else {
        faceDir = dy < 0 ? 'up' : 'down';
      }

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
      VLChat.addMessage(`${speaker}: ${text}`, '#F8FAFC');
    },

    processPhraseForNpc(rawText) {
      const norm = normalizeText(rawText);
      const npc = this.findAddressedNpc(rawText);
      if (!npc) return;

      const p = window.VLCore?.player || { x: 0, y: 0 };

      // 1. «Стой» / «Остановись»
      if (/\b(стой|остановись|постой|замри)\b/.test(norm)) {
        npc.aiHold = true;
        npc.isMoving = false;
        npc.dir = this.computeRelativeDir(npc, p, 'face');
        this.npcSay(npc, 'Стою, слушаю вас.');
        return;
      }

      // 2. «Иди дальше» / «Свободен»
      if (/\b(иди дальше|можешь идти|свободен|свободна|продолжай идти)\b/.test(norm)) {
        npc.aiHold = false;
        npc.aiTimer = 0.2;
        this.npcSay(npc, 'Хорошо, всего доброго!');
        return;
      }

      // 3. «Повернись лицом / спиной / влево / вправо»
      if (/\b(повернись|развернись)\b/.test(norm) || /\b(лицом|спиной|влево|вправо)\b/.test(norm)) {
        npc.aiHold = true;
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

      // 4. «Надень маску» / «Сними маску»
      if (/\b(надень|одень)\s+маск/.test(norm)) {
        npc.aiHold = true;
        VLMaskSystem.setMask(npc, true);
        if (window.VLChat) VLChat.addMessage(`* Незнакомец [${npc.id}] надел маску на лицо.`, '#E09EFF');
        return;
      }

      if (/\b(сними|убери)\s+маск/.test(norm)) {
        npc.aiHold = true;
        VLMaskSystem.setMask(npc, false);
        if (window.VLChat) VLChat.addMessage(`* ${npc.name} [${npc.id}] снял маску с лица.`, '#E09EFF');
        return;
      }

      // 5. «Покажи паспорт / медкарту / лицензии / трудовую / удостоверение»
      if (/\b(покажи|предъяви|дай посмотреть)\b/.test(norm)) {
        npc.aiHold = true;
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

      // 6. «Дай денег [сумма]» — дают редко (~22% шанс при наличии наличных)
      const moneyMatch = norm.match(/\bдай\s+денег(?:\s+(\d+))?/);
      if (moneyMatch) {
        npc.aiHold = true;
        npc.dir = this.computeRelativeDir(npc, p, 'face');
        const reqSum = Math.max(10, Number(moneyMatch[1]) || 200);

        if ((npc.cash || 0) < reqSum || reqSum > 5000) {
          this.npcSay(npc, 'Извини, у меня с собой столько наличных нет.');
          return;
        }

        // Редкий шанс согласия (~22%)
        if (Math.random() < 0.22) {
          npc.cash -= reqSum;
          if (window.VLCore?.player) {
            VLCore.player.cash = (VLCore.player.cash || 0) + reqSum;
          }
          this.npcSay(npc, `Ладно, держи ${reqSum.toLocaleString('ru-RU')} ₽, выручу тебя.`);
          if (window.VLChat) {
            VLChat.addMessage(`[Система] ${npc.isMasked ? 'Гражданин' : npc.name} передал вам ${reqSum.toLocaleString('ru-RU')} ₽.`, '#34D399');
          }
        } else {
          const refusals = [
            'Извини, сам на мели до зарплаты.',
            'Не могу, самому деньги нужны.',
            'Нет лишних наличных, извини.',
          ];
          this.npcSay(npc, refusals[Math.floor(Math.random() * refusals.length)]);
        }
      }
    },
    hookChatPhrases() {
      if (!window.VLChat) {
        setTimeout(() => this.hookChatPhrases(), 80);
        return;
      }

      const prevSubmit = VLChat.submitInput.bind(VLChat);
      VLChat.submitInput = function () {
        const input = document.getElementById('vl-chat-input');
        const raw = input ? input.value.trim() : '';
        const tab = String(this.activeTab || 'rp').toLowerCase();

        const res = prevSubmit();

        // Если это была обычная фраза в РП-чат (не команда с /) — передаём на обработку ближайшему NPC
        if (raw && !raw.startsWith('/') && (tab === 'rp' || tab === 'all' || tab === '')) {
          setTimeout(() => {
            VLNpcVoiceController.processPhraseForNpc(raw);
          }, 180);
        }

        return res;
      };
    },

    // Смена одежды боту (или себе): /skin [ID] [название_одежды]
    registerSkinCommand() {
      if (!window.VLCommands) {
        setTimeout(() => this.registerSkinCommand(), 80);
        return;
      }

      VLCommands.register('/skin', '[ID] [одежда]', 'Сменить одежду боту по ID (start, mvd, dps, medic и др.)', (args, chat) => {
        if (args.length < 2) {
          const available = window.VLOutfits ? Object.keys(VLOutfits.presets).join(', ') : 'start, mvd, dps, medic';
          chat.addMessage(`[Система] Использование: /skin [ID] [одежда]. Доступные комплекты: ${available}`, '#FBBF24');
          return;
        }

        const targetId = Number(args[0]);
        const skinKey = args[1].toLowerCase();

        let target = null;
        if (window.VLCore?.player && Number(VLCore.player.id) === targetId) {
          target = VLCore.player;
        } else if (window.VLCharacters && Array.isArray(VLCharacters.npcs)) {
          target = VLCharacters.npcs.find((n) => Number(n.id) === targetId);
        }

        if (!target) {
          chat.addMessage(`[Система] Персонаж с ID ${args[0]} не найден.`, '#EF4444');
          return;
        }

        if (!window.VLOutfits || !VLOutfits.presets[skinKey]) {
          const available = window.VLOutfits ? Object.keys(VLOutfits.presets).join(', ') : 'start, mvd, dps, medic';
          chat.addMessage(`[Система] Комплект одежды «${skinKey}» не найден. Доступно: ${available}`, '#EF4444');
          return;
        }

        target.appearance = JSON.parse(JSON.stringify(VLOutfits.presets[skinKey]));
        chat.addMessage(`[Система] Одежда персонажа ${target.shortName || target.name} [ID ${target.id}] изменена на «${skinKey}».`, '#34D399');
      });
    },
  };
  window.VLMaskSystem = VLMaskSystem;
  window.VLNpcVoiceController = VLNpcVoiceController;

  function bootNpcVoiceAndSkins() {
    VLMaskSystem.init();
    VLNpcVoiceController.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootNpcVoiceAndSkins);
  } else {
    bootNpcVoiceAndSkins();
  }
})();
