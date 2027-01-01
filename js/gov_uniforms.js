(function () {
  'use strict';

  function injectGovUniformStyles() {
    const old = document.getElementById('vl-gov-uniform-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-uniform-styles';
    style.textContent = `
      .vl-gov-overlay .vl-gov-subcard {
        width: min(820px, 94vw);
        max-height: 86vh;
      }
      .vl-uni-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
        gap: 10px;
        max-height: 410px;
        overflow-y: auto;
        padding-right: 4px;
      }
      .vl-uni-card {
        background: rgba(24, 21, 52, 0.9);
        border: 1.5px solid rgba(255, 255, 255, 0.14);
        border-radius: 8px;
        padding: 10px 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        transition: border-color 0.14s ease, background 0.14s ease, transform 0.1s ease;
      }
      .vl-uni-card:hover {
        border-color: #60a5fa;
        background: rgba(38, 34, 78, 0.95);
        transform: translateY(-2px);
      }
      .vl-uni-card.active {
        border-color: #22c55e;
        background: rgba(22, 68, 48, 0.65);
      }
      .vl-uni-swatch {
        width: 58px;
        height: 78px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45);
      }
      .vl-uni-label {
        font-size: 10.5px;
        font-weight: 800;
        color: #f1f5f9;
        text-align: center;
        line-height: 1.25;
      }
    `;
    document.head.appendChild(style);
  }

  const GOV_UNIFORM_PRESETS = {
    gov_m_grey_pullover: {
      name: '[М] Серый костюм с чёрным пуловером',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#8c857e', lapelColor: '#6e6862', shirtColor: '#dbeafe', tieColor: '#18181b', sleeveColor: '#8c857e' },
      legs: { type: 'trousers', color: '#78716c' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_black_redtie: {
      name: '[М] Чёрный костюм с красным галстуком',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#14161a', lapelColor: '#090a0d', shirtColor: '#cbd5e1', tieColor: '#dc2626', sleeveColor: '#14161a' },
      legs: { type: 'trousers', color: '#1f2228' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_black_pinstripe: {
      name: '[М] Чёрный костюм-тройка с белой рубашкой',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#111216', lapelColor: '#090a0c', shirtColor: '#f8fafc', tieColor: '#18181b', sleeveColor: '#111216' },
      legs: { type: 'trousers', color: '#111216' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_navy_open: {
      name: '[М] Тёмно-синий костюм с белой рубашкой',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#1e3a8a', lapelColor: '#172554', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#1e3a8a' },
      legs: { type: 'trousers', color: '#172554' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_olive_suit: {
      name: '[М] Оливково-серый классический костюм',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#4b5548', lapelColor: '#374135', shirtColor: '#e2e8f0', tieColor: '#111827', sleeveColor: '#4b5548' },
      legs: { type: 'trousers', color: '#272c26' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_blue_stripe: {
      name: '[М] Синий пиджак с красным галстуком',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#1d4ed8', lapelColor: '#1e3a8a', shirtColor: '#f1f5f9', tieColor: '#dc2626', sleeveColor: '#1d4ed8' },
      legs: { type: 'trousers', color: '#1e3a8a' },
      feet: { type: 'dress_shoes', color: '#5c2d16', soleColor: '#291207' },
    },
    gov_m_fso_tactical: {
      name: '[М] Тактическая форма ФСО (чёрная с кепкой)',
      head: { type: 'cap', color: '#0b0d11', visorColor: '#050608' },
      top: { type: 'tactical_vest', color: '#111318', vestColor: '#1e222b', shirtColor: '#0b0d11', sleeveColor: '#111318' },
      legs: { type: 'cargo_pants', color: '#111318', pocketColor: '#090a0d' },
      feet: { type: 'combat_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_m_blue_parade: {
      name: '[М] Синий ведомственный китель с фуражкой',
      head: { type: 'police_cap', color: '#174978', bandColor: '#0f172a', visorColor: '#05070c', badgeColor: '#facc15' },
      top: { type: 'uniform_tunic', color: '#174978', collarColor: '#facc15', shirtColor: '#f8fafc', tieColor: '#0f172a', badgeColor: '#facc15', sleeveColor: '#174978' },
      legs: { type: 'uniform_pants', color: '#174978', stripeColor: '#38bdf8' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_f_white_skirt: {
      name: '[Ж] Белая блузка и чёрные брюки',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#f8fafc', lapelColor: '#e2e8f0', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#f8fafc' },
      legs: { type: 'trousers', color: '#14161a' },
      feet: { type: 'dress_shoes', color: '#14161a', soleColor: '#090a0d' },
    },
    gov_f_black_glasses: {
      name: '[Ж] Чёрный деловой костюм с белой блузой',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#18181b', lapelColor: '#09090b', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#18181b' },
      legs: { type: 'trousers', color: '#18181b' },
      feet: { type: 'dress_shoes', color: '#18181b', soleColor: '#09090b' },
    },
    gov_f_dark_skirt_pin: {
      name: '[Ж] Графитовый жакет с белой блузкой',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#334155', lapelColor: '#1e293b', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#334155' },
      legs: { type: 'trousers', color: '#1e293b' },
      feet: { type: 'dress_shoes', color: '#18181b', soleColor: '#09090b' },
    },
    gov_f_beige_suit: {
      name: '[Ж] Бежевый классический деловой костюм',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#c2ae95', lapelColor: '#9c8870', shirtColor: '#f5efe6', tieColor: 'none', sleeveColor: '#c2ae95' },
      legs: { type: 'trousers', color: '#b8a48c' },
      feet: { type: 'dress_shoes', color: '#9c8870', soleColor: '#6e5d49' },
    },
    gov_f_fso_tactical: {
      name: '[Ж] Тактическая форма ФСО (бронежилет)',
      head: { type: 'cap', color: '#0b0d11', visorColor: '#050608' },
      top: { type: 'tactical_vest', color: '#181b22', vestColor: '#272c38', shirtColor: '#090a0d', sleeveColor: '#181b22' },
      legs: { type: 'cargo_pants', color: '#111318', pocketColor: '#090a0d' },
      feet: { type: 'combat_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_f_blue_pilotka: {
      name: '[Ж] Синий ведомственный китель с фуражкой',
      head: { type: 'police_cap', color: '#174978', bandColor: '#0f172a', visorColor: '#05070c', badgeColor: '#38bdf8' },
      top: { type: 'uniform_tunic', color: '#174978', collarColor: '#38bdf8', shirtColor: '#f8fafc', tieColor: '#0f172a', badgeColor: '#facc15', sleeveColor: '#174978' },
      legs: { type: 'uniform_pants', color: '#174978', stripeColor: '#38bdf8' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
  };

  const VLGovUniforms = {
    PRESETS: GOV_UNIFORM_PRESETS,

    init() {
      injectGovUniformStyles();
      this.registerPresetsInEngine();
      this.hookVLGovFaction();
      this.startAppearanceKeeper();
    },

    getAllPlayerObjects() {
      return [
        window.VLCore?.player,
        window.VLCharacters?.player,
        window.VLCharacters?.localPlayer,
        window.VLCharacters?.state?.player,
      ].filter(Boolean);
    },

    getEntityName(ent) {
      if (!ent) return 'Неизвестный';
      return ent._realShortName || ent._realName || ent.shortName || ent.name || 'Денис Вишневский';
    },

    registerPresetsInEngine() {
      const reg = () => {
        if (window.VLCharacters?.presets) {
          Object.entries(GOV_UNIFORM_PRESETS).forEach(([id, preset]) => {
            VLCharacters.presets[id] = JSON.parse(JSON.stringify(preset));
          });
        } else {
          setTimeout(reg, 50);
        }
      };
      reg();
    },

    applyUniformToEntity(target, presetId) {
      const preset = GOV_UNIFORM_PRESETS[presetId];
      if (!target || !preset) return;

      if (window.VLCharacters?.presets) {
        VLCharacters.presets[presetId] = JSON.parse(JSON.stringify(preset));
      }

      const patchEntity = (obj) => {
        if (!obj || typeof obj !== 'object') return;
        obj.govUniformId = presetId;
        obj.outfitKey = presetId;
        obj.outfit = presetId;
        obj.uniform = presetId;
        if (!obj.appearance || typeof obj.appearance !== 'object') {
          obj.appearance = {};
        }
        obj.appearance.head = JSON.parse(JSON.stringify(preset.head));
        obj.appearance.top = JSON.parse(JSON.stringify(preset.top));
        obj.appearance.legs = JSON.parse(JSON.stringify(preset.legs));
        obj.appearance.feet = JSON.parse(JSON.stringify(preset.feet));

        if (typeof window.VLCharacters?.setOutfit === 'function') {
          try { VLCharacters.setOutfit(obj, presetId); } catch (e) {}
        }
        if (typeof window.VLCharacters?.applyOutfit === 'function') {
          try { VLCharacters.applyOutfit(obj, presetId); } catch (e) {}
        }
      };

      patchEntity(target);

      const players = this.getAllPlayerObjects();
      const tName = this.getEntityName(target).trim().toLowerCase();
      const isMe = players.includes(target) ||
        Boolean(target.isPlayer) ||
        Number(target.id) === 1 ||
        players.some((pl) => this.getEntityName(pl).trim().toLowerCase() === tName);

      if (isMe) {
        players.forEach((pl) => patchEntity(pl));
      } else if (Array.isArray(window.VLCharacters?.npcs)) {
        const realNpc = VLCharacters.npcs.find((n) => n && (n === target || Number(n.id) === Number(target.id) || this.getEntityName(n).trim().toLowerCase() === tName));
        if (realNpc) patchEntity(realNpc);
      }
    },

    startAppearanceKeeper() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._keeperBound) return;
        this._keeperBound = true;

        VLBus.on('render:frame', () => {
          const players = this.getAllPlayerObjects();
          const activeGovId = players.map((p) => p.govUniformId).find((id) => id && GOV_UNIFORM_PRESETS[id]);
          if (activeGovId) {
            const pr = GOV_UNIFORM_PRESETS[activeGovId];
            players.forEach((p) => {
              if (!p.appearance || p.appearance.top?.color !== pr.top.color || p.appearance.head?.type !== pr.head.type) {
                this.applyUniformToEntity(p, activeGovId);
              }
            });
          }

          if (Array.isArray(window.VLCharacters?.npcs)) {
            VLCharacters.npcs.forEach((npc) => {
              if (npc && npc.govUniformId && GOV_UNIFORM_PRESETS[npc.govUniformId]) {
                const pr = GOV_UNIFORM_PRESETS[npc.govUniformId];
                if (!npc.appearance || npc.appearance.top?.color !== pr.top.color || npc.appearance.head?.type !== pr.head.type) {
                  this.applyUniformToEntity(npc, npc.govUniformId);
                }
              }
            });
          }
        });
      };
      bind();
    },

    renderUniformSwatchHtml(preset) {
      const jacket = preset.top?.color || '#18181b';
      const shirt = preset.top?.shirtColor || '#f8fafc';
      const tie = preset.top?.tieColor && preset.top.tieColor !== 'none' ? preset.top.tieColor : null;
      const pants = preset.legs?.color || '#18181b';
      const hat = preset.head?.type && preset.head.type !== 'none' ? preset.head.color : null;

      return (
        '<div class="vl-uni-swatch">' +
          (hat ? '<div style="height:12px; background:' + hat + '; border-bottom:2px solid #facc15;"></div>' : '') +
          '<div style="flex:1; background:' + jacket + '; position:relative; display:flex; justify-content:center;">' +
            '<div style="width:16px; height:26px; background:' + shirt + '; clip-path:polygon(0 0, 100% 0, 50% 100%);"></div>' +
            (tie ? '<div style="position:absolute; top:2px; width:5px; height:22px; background:' + tie + '; clip-path:polygon(20% 0, 80% 0, 100% 80%, 50% 100%, 0 80%);"></div>' : '') +
          '</div>' +
          '<div style="height:28px; background:' + pants + '; border-top:1px solid rgba(0,0,0,0.4);"></div>' +
        '</div>'
      );
    },

    hookVLGovFaction() {
      const attach = () => {
        if (!window.VLGovFaction) {
          setTimeout(attach, 60);
          return;
        }

        Object.entries(GOV_UNIFORM_PRESETS).forEach(([id, preset]) => {
          VLGovFaction.registerUniform({ id, name: preset.name });
        });

        if (!VLGovFaction.applyRankToMember._govUniHook) {
          const origApplyRank = VLGovFaction.applyRankToMember.bind(VLGovFaction);
          VLGovFaction.applyRankToMember = function (member, newRank) {
            origApplyRank(member, newRank);
            const r = Math.max(1, Number(member?.factionRank) || 1);
            const uniId = this.rankUniforms[r];
            if (uniId && GOV_UNIFORM_PRESETS[uniId]) {
              VLGovUniforms.applyUniformToEntity(member, uniId);
            }
          };
          VLGovFaction.applyRankToMember._govUniHook = true;
        }

        if (!VLGovFaction.openUniformPickerModal._uniCleanHook) {
          VLGovFaction.openUniformPickerModal = function (target) {
            const tName = VLGovUniforms.getEntityName(target);
            const cardsHtml = Object.entries(GOV_UNIFORM_PRESETS).map(([id, preset]) => {
              const isCur = target.govUniformId === id;
              return (
                '<div class="vl-uni-card ' + (isCur ? 'active' : '') + '" data-pick-uni="' + id + '">' +
                  VLGovUniforms.renderUniformSwatchHtml(preset) +
                  '<div class="vl-uni-label">' + preset.name + '</div>' +
                '</div>'
              );
            }).join('');

            this.openSubModal(
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<div style="font-size:15px; font-weight:900; color:#fff;">СМЕНИТЬ ФОРМУ: ' + tName.toUpperCase() + '</div>' +
                '<button type="button" class="vl-gov-btn outline" id="vl-uni-cancel">Закрыть</button>' +
              '</div>' +
              '<div class="vl-uni-grid">' + cardsHtml + '</div>'
            );
            document.getElementById('vl-uni-cancel').onclick = () => this.closeSubModal();
            document.querySelectorAll('[data-pick-uni]').forEach((card) => {
              card.onclick = () => {
                const key = card.dataset.pickUni;
                const label = GOV_UNIFORM_PRESETS[key]?.name || key;
                VLGovUniforms.applyUniformToEntity(target, key);
                if (window.VLChat) VLChat.addMessage('[Правительство] Форма сотрудника ' + tName + ' изменена: ' + label + '.', '#38BDF8');
                this.closeSubModal();
              };
            });
          };
          VLGovFaction.openUniformPickerModal._uniCleanHook = true;
        }
      };
      attach();
    },
  };

  window.VLGovUniforms = VLGovUniforms;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovUniforms.init());
  } else {
    VLGovUniforms.init();
  }
})();
