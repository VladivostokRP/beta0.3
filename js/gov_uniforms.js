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
      govStyle: 'm_grey_pullover',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#8c857e', lapelColor: '#6e6862', shirtColor: '#dbeafe', tieColor: '#18181b', sleeveColor: '#8c857e' },
      legs: { type: 'trousers', color: '#78716c' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_black_redtie: {
      name: '[М] Чёрный костюм с красным галстуком',
      govStyle: 'm_black_redtie',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#14161a', lapelColor: '#090a0d', shirtColor: '#cbd5e1', tieColor: '#dc2626', sleeveColor: '#14161a' },
      legs: { type: 'trousers', color: '#1f2228' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_black_pinstripe: {
      name: '[М] Чёрный костюм-тройка с белой рубашкой',
      govStyle: 'm_black_pinstripe',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#111216', lapelColor: '#090a0c', shirtColor: '#f8fafc', tieColor: '#18181b', sleeveColor: '#111216' },
      legs: { type: 'trousers', color: '#111216' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_navy_open: {
      name: '[М] Тёмно-синий костюм с белой рубашкой',
      govStyle: 'm_navy_open',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#1e3a8a', lapelColor: '#172554', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#1e3a8a' },
      legs: { type: 'trousers', color: '#172554' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_olive_suit: {
      name: '[М] Оливково-серый классический костюм',
      govStyle: 'm_olive_suit',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#4b5548', lapelColor: '#374135', shirtColor: '#e2e8f0', tieColor: '#111827', sleeveColor: '#4b5548' },
      legs: { type: 'trousers', color: '#272c26' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_m_blue_stripe: {
      name: '[М] Синий пиджак с красным галстуком',
      govStyle: 'm_blue_stripe',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#1d4ed8', lapelColor: '#1e3a8a', shirtColor: '#f1f5f9', tieColor: '#dc2626', sleeveColor: '#1d4ed8' },
      legs: { type: 'trousers', color: '#1e3a8a' },
      feet: { type: 'dress_shoes', color: '#5c2d16', soleColor: '#291207' },
    },
    gov_m_fso_tactical: {
      name: '[М] Тактическая форма ФСО (чёрная с кепкой)',
      govStyle: 'm_fso_tactical',
      head: { type: 'cap', color: '#0b0d11', visorColor: '#050608' },
      top: { type: 'tactical_vest', color: '#111318', vestColor: '#1e222b', shirtColor: '#0b0d11', sleeveColor: '#111318' },
      legs: { type: 'cargo_pants', color: '#111318', pocketColor: '#090a0d' },
      feet: { type: 'combat_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_m_blue_parade: {
      name: '[М] Синий ведомственный китель с фуражкой',
      govStyle: 'm_blue_parade',
      head: { type: 'police_cap', color: '#174978', bandColor: '#0f172a', visorColor: '#05070c', badgeColor: '#facc15' },
      top: { type: 'uniform_tunic', color: '#174978', collarColor: '#facc15', shirtColor: '#f8fafc', tieColor: '#0f172a', badgeColor: '#facc15', sleeveColor: '#174978' },
      legs: { type: 'uniform_pants', color: '#174978', stripeColor: '#38bdf8' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
    gov_f_white_skirt: {
      name: '[Ж] Белая блузка и чёрная юбка',
      govStyle: 'f_white_skirt',
      isFemale: true,
      hairColor: '#4a3222',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#f8fafc', lapelColor: '#e2e8f0', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#f8fafc' },
      legs: { type: 'trousers', color: '#14161a' },
      feet: { type: 'dress_shoes', color: '#14161a', soleColor: '#090a0d' },
    },
    gov_f_black_glasses: {
      name: '[Ж] Чёрный деловой костюм с белой блузой',
      govStyle: 'f_black_glasses',
      isFemale: true,
      hairColor: '#4a3222',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#18181b', lapelColor: '#09090b', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#18181b' },
      legs: { type: 'trousers', color: '#18181b' },
      feet: { type: 'dress_shoes', color: '#18181b', soleColor: '#09090b' },
    },
    gov_f_dark_skirt_pin: {
      name: '[Ж] Графитовый жакет с белой блузкой',
      govStyle: 'f_dark_skirt_pin',
      isFemale: true,
      hairColor: '#4a3222',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#334155', lapelColor: '#1e293b', shirtColor: '#f8fafc', tieColor: 'none', sleeveColor: '#334155' },
      legs: { type: 'trousers', color: '#1e293b' },
      feet: { type: 'dress_shoes', color: '#18181b', soleColor: '#09090b' },
    },
    gov_f_beige_suit: {
      name: '[Ж] Бежевый классический деловой костюм',
      govStyle: 'f_beige_suit',
      isFemale: true,
      hairColor: '#4a3222',
      head: { type: 'none' },
      top: { type: 'suit_jacket', color: '#c2ae95', lapelColor: '#9c8870', shirtColor: '#f5efe6', tieColor: 'none', sleeveColor: '#c2ae95' },
      legs: { type: 'trousers', color: '#b8a48c' },
      feet: { type: 'dress_shoes', color: '#9c8870', soleColor: '#6e5d49' },
    },
    gov_f_fso_tactical: {
      name: '[Ж] Тактическая форма ФСО (бронежилет)',
      govStyle: 'f_fso_tactical',
      isFemale: true,
      hairColor: '#6b442a',
      head: { type: 'cap', color: '#0b0d11', visorColor: '#050608' },
      top: { type: 'tactical_vest', color: '#181b22', vestColor: '#272c38', shirtColor: '#090a0d', sleeveColor: '#181b22' },
      legs: { type: 'cargo_pants', color: '#111318', pocketColor: '#090a0d' },
      feet: { type: 'combat_boots', color: '#090a0d', soleColor: '#040507' },
    },
    gov_f_blue_pilotka: {
      name: '[Ж] Синий ведомственный китель с фуражкой',
      govStyle: 'f_blue_pilotka',
      isFemale: true,
      hairColor: '#1e1b18',
      head: { type: 'police_cap', color: '#174978', bandColor: '#0f172a', visorColor: '#05070c', badgeColor: '#38bdf8' },
      top: { type: 'uniform_tunic', color: '#174978', collarColor: '#38bdf8', shirtColor: '#f8fafc', tieColor: '#0f172a', badgeColor: '#facc15', sleeveColor: '#174978' },
      legs: { type: 'uniform_pants', color: '#174978', stripeColor: '#38bdf8' },
      feet: { type: 'dress_shoes', color: '#090d16', soleColor: '#05070c' },
    },
  };

  const VLGovUniforms = {
    PRESETS: GOV_UNIFORM_PRESETS,
    activePlayerUniformId: null,

    init() {
      injectGovUniformStyles();
      this.registerPresetsInEngine();
      this.hookVLGovFaction();
      this.hookPlayerDirectRender();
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
        obj.appearance.govStyle = preset.govStyle;
        obj.appearance.isFemale = Boolean(preset.isFemale);
        obj.appearance.hairColor = preset.hairColor || '#3b281c';
        obj.appearance.head = JSON.parse(JSON.stringify(preset.head));
        obj.appearance.top = JSON.parse(JSON.stringify(preset.top));
        obj.appearance.legs = JSON.parse(JSON.stringify(preset.legs));
        obj.appearance.feet = JSON.parse(JSON.stringify(preset.feet));

        if (typeof window.VLCharacters?.setOutfit === 'function') {
          try { VLCharacters.setOutfit(obj, presetId); } catch (e) {}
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
        this.activePlayerUniformId = presetId;
        players.forEach((pl) => patchEntity(pl));
        if (window.VLCharacters?.state) {
          window.VLCharacters.state.govUniformId = presetId;
          window.VLCharacters.state.outfitKey = presetId;
          window.VLCharacters.state.appearance = JSON.parse(JSON.stringify(preset));
        }
      } else if (Array.isArray(window.VLCharacters?.npcs)) {
        const realNpc = VLCharacters.npcs.find((n) => n && (n === target || Number(n.id) === Number(target.id) || this.getEntityName(n).trim().toLowerCase() === tName));
        if (realNpc) patchEntity(realNpc);
      }
    },

    hookPlayerDirectRender() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._directRenderBound) return;
        this._directRenderBound = true;

        VLBus.on('world:rendered', ({ ctx, width, height, camX, camY, anchorScreenY }) => {
          if (!ctx) return;
          const players = this.getAllPlayerObjects();
          const p = players[0];
          if (!p) return;

          const activeGovId = this.activePlayerUniformId ||
            players.map((pl) => pl.govUniformId).find((id) => id && GOV_UNIFORM_PRESETS[id]) ||
            window.VLCharacters?.state?.govUniformId;

          const showDocTimer = Number(window.VLGovRadialAndSky?.showingDocTimer) || 0;
          if (!activeGovId && showDocTimer <= 0) return;

          const preset = activeGovId ? GOV_UNIFORM_PRESETS[activeGovId] : {
            top: p.appearance?.top || { color: '#374151', shirtColor: '#f8fafc', tieColor: '#18181b' },
            legs: p.appearance?.legs || { color: '#1f2937' },
            feet: p.appearance?.feet || { color: '#090d16' },
            head: p.appearance?.head || { type: 'none' },
          };

          const cx = Number.isFinite(camX) ? camX : (p.x || 0);
          const cy = Number.isFinite(camY) ? camY : (p.y || 0);
          const aY = Number.isFinite(anchorScreenY) ? anchorScreenY : Math.round(height * 0.56);

          const sx = Math.round(width * 0.5 + ((p.x || 0) - cx));
          const sy = Math.round(aY + ((p.y || 0) - cy) - (Number(p.jumpZ) || 0));

          const st = window.VLCharacters?.state || p;
          this.drawGovOutfitOverlay(ctx, {
            dir: st.dir || p.dir || 'down',
            isMoving: Boolean(st.isMoving || p.isMoving),
            walkPhase: st.walkPhase || p.walkPhase || 0,
            skinTone: p.skinTone || '#ecc2a1',
            showDoc: showDocTimer > 0,
          }, sx, sy, preset);
        });
      };
      bind();
    },

    drawGovOutfitOverlay(ctx, entity, sx, sy, app) {
      const dir = entity.dir || 'down';
      const isMoving = Boolean(entity.isMoving);
      const phase = entity.walkPhase || 0;
      const swing = isMoving ? Math.sin(phase) * 4.2 : 0;
      const bob = isMoving ? Math.abs(Math.cos(phase)) * 1.2 : 0;

      const isFemale = Boolean(app.isFemale);
      const hairCol = app.hairColor || '#2b1e16';
      const skin = entity.skinTone || '#ecc2a1';
      const jacketCol = app.top?.color || '#18181b';
      const lapelCol = app.top?.lapelColor || '#09090b';
      const shirtCol = app.top?.shirtColor || '#f8fafc';
      const tieCol = app.top?.tieColor && app.top.tieColor !== 'none' ? app.top.tieColor : null;
      const sleeveCol = app.top?.sleeveColor || jacketCol;
      const pantsCol = app.legs?.color || '#18181b';
      const shoeCol = app.feet?.color || '#090d16';
      const hatType = app.head?.type || 'none';
      const hatCol = app.head?.color || '#174978';
      const isSkirt = app.govStyle === 'f_white_skirt' || app.govStyle === 'f_dark_skirt_pin' || app.govStyle === 'f_blue_pilotka';

      ctx.save();
      ctx.translate(sx, sy);

      // Ноги, юбка/брюки и обувь
      if (dir === 'down' || dir === 'up') {
        [-3.4, 3.4].forEach((lx, idx) => {
          const lOff = idx === 0 ? swing * 0.45 : -swing * 0.45;
          if (isSkirt) {
            ctx.fillStyle = '#dfb598';
            ctx.fillRect(lx - 1.9, -13 - bob, 3.8, 10);
          } else {
            ctx.fillStyle = pantsCol;
            ctx.beginPath();
            ctx.roundRect(lx - 2.6, -19 - bob, 5.2, 17, 1.5);
            ctx.fill();
          }

          ctx.fillStyle = shoeCol;
          ctx.beginPath();
          ctx.roundRect(lx - 2.7, -4.2 + lOff * 0.35, 5.4, 3.6, 1.4);
          ctx.fill();
        });
      } else {
        const s = dir === 'right' ? 1 : -1;
        [-1, 1].forEach((legSign) => {
          const stepX = s * legSign * swing * 0.85;
          ctx.save();
          ctx.translate(stepX, 0);
          if (isSkirt) {
            ctx.fillStyle = '#dfb598';
            ctx.fillRect(-2.0, -13 - bob, 4.0, 10);
          } else {
            ctx.fillStyle = pantsCol;
            ctx.beginPath();
            ctx.roundRect(-2.8, -19 - bob, 5.6, 17, 1.8);
            ctx.fill();
          }
          ctx.fillStyle = shoeCol;
          ctx.beginPath();
          ctx.roundRect(-2.8 + (s > 0 ? 0 : -1.4), -3.4, 7.0, 3.4, 1.5);
          ctx.fill();
          ctx.restore();
        });
      }

      if (isSkirt) {
        ctx.fillStyle = pantsCol;
        if (dir === 'down' || dir === 'up') {
          ctx.beginPath();
          ctx.roundRect(-6.6, -20 - bob, 13.2, 9.5, 1.5);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.roundRect(-4.3, -20 - bob, 8.6, 9.5, 1.8);
          ctx.fill();
        }
      }

      // Торс (пиджак / китель / бронежилет)
      const torsoW = isFemale ? 14.0 : 15.8;
      const torsoH = 16.5;
      const torsoTop = -34.5 - bob;

      if (dir === 'down' || dir === 'up') {
        ctx.fillStyle = jacketCol;
        ctx.beginPath();
        ctx.roundRect(-torsoW * 0.5, torsoTop, torsoW, torsoH, [3.5, 3.5, 1.5, 1.5]);
        ctx.fill();

        if (dir === 'down') {
          ctx.fillStyle = shirtCol;
          ctx.beginPath();
          ctx.moveTo(-3.4, torsoTop);
          ctx.lineTo(0, torsoTop + 9.5);
          ctx.lineTo(3.4, torsoTop);
          ctx.closePath();
          ctx.fill();

          if (tieCol) {
            ctx.fillStyle = tieCol;
            ctx.beginPath();
            ctx.moveTo(-1.1, torsoTop + 1.2);
            ctx.lineTo(1.1, torsoTop + 1.2);
            ctx.lineTo(1.4, torsoTop + 8.5);
            ctx.lineTo(0, torsoTop + 10.5);
            ctx.lineTo(-1.4, torsoTop + 8.5);
            ctx.closePath();
            ctx.fill();
          }

          ctx.strokeStyle = lapelCol;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-3.8, torsoTop + 0.5);
          ctx.lineTo(-0.4, torsoTop + 9.5);
          ctx.moveTo(3.8, torsoTop + 0.5);
          ctx.lineTo(0.4, torsoTop + 9.5);
          ctx.stroke();

          if (app.top?.type === 'uniform_tunic') {
            ctx.fillStyle = '#facc15';
            ctx.fillRect(-5.6, torsoTop + 1.2, 2.4, 1.3);
            ctx.fillRect(3.2, torsoTop + 1.2, 2.4, 1.3);
            [torsoTop + 8, torsoTop + 11, torsoTop + 14].forEach((by) => {
              ctx.beginPath();
              ctx.arc(0, by, 0.9, 0, Math.PI * 2);
              ctx.fill();
            });
          }
        }
      } else {
        ctx.fillStyle = jacketCol;
        ctx.beginPath();
        ctx.roundRect(-4.5, torsoTop, 9.0, torsoH, 3);
        ctx.fill();
      }

      // Руки
      if (dir === 'down' || dir === 'up') {
        [-torsoW * 0.5 - 1.8, torsoW * 0.5 + 1.8].forEach((ax, idx) => {
          if (idx === 1 && entity.showDoc) return;
          const armSwing = idx === 0 ? -swing * 0.4 : swing * 0.4;
          ctx.fillStyle = sleeveCol;
          ctx.beginPath();
          ctx.roundRect(ax - 2.0, torsoTop + 0.5 + armSwing * 0.25, 4.0, 13.5, 2);
          ctx.fill();

          ctx.fillStyle = app.top?.type === 'tactical_vest' ? '#090a0d' : skin;
          ctx.beginPath();
          ctx.arc(ax, torsoTop + 15.0 + armSwing * 0.25, 1.9, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (!entity.showDoc) {
        const s = dir === 'right' ? 1 : -1;
        ctx.save();
        ctx.translate(s * swing * 0.65, torsoTop + 1.2);
        ctx.fillStyle = sleeveCol;
        ctx.beginPath();
        ctx.roundRect(-2.3, 0, 4.6, 13.5, 2.2);
        ctx.fill();
        ctx.fillStyle = app.top?.type === 'tactical_vest' ? '#090a0d' : skin;
        ctx.beginPath();
        ctx.arc(0, 14.5, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Голова и головной убор
      const headY = -41 - bob;
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, headY, 5.8, 0, Math.PI * 2);
      ctx.fill();

      if (isFemale && dir !== 'up') {
        ctx.fillStyle = hairCol;
        ctx.fillRect(-6.4, headY - 1.5, 2.0, 11);
        ctx.fillRect(4.4, headY - 1.5, 2.0, 11);
      }
      ctx.fillStyle = hairCol;
      if (dir === 'up') {
        ctx.beginPath();
        ctx.arc(0, headY, 6.0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, headY - 1.2, 6.0, Math.PI * 0.95, Math.PI * 0.05);
        ctx.fill();
      }

      if (dir === 'down') {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-2.6, headY - 0.8, 1.2, 1.3);
        ctx.fillRect(1.4, headY - 0.8, 1.2, 1.3);
      } else if (dir === 'left' || dir === 'right') {
        const s = dir === 'right' ? 1 : -1;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(s * 2.8, headY - 0.8, 1.2, 1.3);
      }

      if (hatType === 'police_cap') {
        ctx.fillStyle = hatCol;
        ctx.beginPath();
        ctx.ellipse(0, headY - 5.5, 8.2, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-6.2, headY - 4.8, 12.4, 2.2);
        if (dir === 'down') {
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(0, headY - 4.0, 1.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#05070c';
          ctx.beginPath();
          ctx.ellipse(0, headY - 2.6, 6.4, 1.6, 0, 0, Math.PI);
          ctx.fill();
        }
      } else if (hatType === 'cap') {
        ctx.fillStyle = hatCol;
        ctx.beginPath();
        ctx.arc(0, headY - 1.5, 6.2, Math.PI, 0);
        ctx.fill();
        if (dir === 'down') {
          ctx.fillStyle = '#050608';
          ctx.beginPath();
          ctx.ellipse(0, headY - 2.2, 6.4, 1.8, 0, 0, Math.PI);
          ctx.fill();
        }
      }

      // Визуальная анимация «Показать документы» — поднятая правая рука с раскрытой красной корочкой РФ
      if (entity.showDoc) {
        const handX = dir === 'left' ? -15.5 : 15.5;
        const handY = -45 - bob;

        ctx.strokeStyle = sleeveCol;
        ctx.lineWidth = 4.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(dir === 'left' ? -6 : 6, -32 - bob);
        ctx.lineTo(handX, handY);
        ctx.stroke();

        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.arc(handX, handY, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(handX - 8, handY - 9, 16, 11);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(handX - 7, handY - 8, 6.2, 9);
        ctx.fillRect(handX + 0.8, handY - 8, 6.2, 9);
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(handX - 3.9, handY - 3.8, 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(handX + 1.5, handY - 6.6, 4.8, 1.4);
      }

      ctx.restore();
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
              const isCur = (target.govUniformId || VLGovUniforms.activePlayerUniformId) === id;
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
